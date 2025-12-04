const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/transactions.json');

class LocalStorageService {
  constructor() {
    this.ensureDataDirectory();
  }

  async ensureDataDirectory() {
    const dir = path.dirname(DATA_FILE);
    try {
      await fs.mkdir(dir, { recursive: true });
      // Criar arquivo vazio se não existir
      try {
        await fs.access(DATA_FILE);
      } catch {
        await fs.writeFile(DATA_FILE, JSON.stringify([]));
      }
    } catch (error) {
      console.error('Erro ao criar diretório de dados:', error);
    }
  }

  async readData() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Erro ao ler dados:', error);
      return [];
    }
  }

  async writeData(data) {
    try {
      await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error('Erro ao escrever dados:', error);
      return false;
    }
  }

  async create(transacao) {
    const data = await this.readData();
    const newId = data.length > 0 ? Math.max(...data.map(t => t.id)) + 1 : 1;
    const newTransacao = {
      id: newId,
      ...transacao,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    data.push(newTransacao);
    await this.writeData(data);
    return newTransacao;
  }

  async findAll() {
    return await this.readData();
  }

  async findById(id) {
    const data = await this.readData();
    return data.find(t => t.id === parseInt(id));
  }

  async update(id, updates) {
    const data = await this.readData();
    const index = data.findIndex(t => t.id === parseInt(id));
    if (index === -1) return null;
    
    data[index] = {
      ...data[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await this.writeData(data);
    return data[index];
  }

  async delete(id) {
    const data = await this.readData();
    const filteredData = data.filter(t => t.id !== parseInt(id));
    if (data.length === filteredData.length) return false;
    await this.writeData(filteredData);
    return true;
  }
}

module.exports = new LocalStorageService();
