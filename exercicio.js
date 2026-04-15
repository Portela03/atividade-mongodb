// ============================================================
// Exercício Prático: Sistema de Cadastro de Produtos - MongoDB
// ============================================================

// 1. Criar o Banco de Dados e a Coleção
// "use loja" não é JavaScript válido em arquivos .js — usamos db.getSiblingDB()
db = db.getSiblingDB("loja");
db.createCollection("produtos");

// ============================================================
// 2. Inserir Documentos (Create)
// ============================================================
db.produtos.insertMany([
  { "nome": "Notebook", "preco": 3500.00, "estoque": 10, "categoria": "eletronicos" },
  { "nome": "Cadeira Gamer", "preco": 1200.00, "estoque": 5, "tags": ["moveis", "gamer"] },
  { "nome": "Mouse", "preco": 150.00, "estoque": 50 }
]);

// ============================================================
// 3. Consultar Documentos (Read)
// ============================================================

// Listar todos os produtos
db.produtos.find().pretty();

// Buscar produtos com preço maior que 1000
db.produtos.find({ "preco": { $gt: 1000 } });

// Buscar produtos na categoria "eletronicos"
db.produtos.find({ "categoria": "eletronicos" });

// ============================================================
// 4. Atualizar Documentos (Update)
// ============================================================

// Aumentar o preço do Mouse para 180
db.produtos.updateOne(
  { "nome": "Mouse" },
  { $set: { "preco": 180.00 } }
);

// ============================================================
// 5. Remover Documentos (Delete)
// ============================================================

// Remover produtos com estoque zero
db.produtos.deleteMany({ "estoque": 0 });

// ============================================================
// 6. Limpar o Ambiente
// ============================================================

// Remover a coleção
db.produtos.drop();

// Remover o banco de dados
db.dropDatabase();
