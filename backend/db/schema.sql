-- Execute este script no MySQL antes de iniciar o backend

CREATE DATABASE IF NOT EXISTS dsw2_atividade_4bim
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE dsw2_atividade_4bim;

CREATE TABLE IF NOT EXISTS newsletter (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  preco DECIMAL(10,2) NOT NULL,
  estoque INT NOT NULL DEFAULT 0,
  marca VARCHAR(100),
  modelo VARCHAR(100),
  descricao TEXT,
  capa VARCHAR(500),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dados de exemplo (opcional)
INSERT INTO newsletter (email) VALUES ('joao.marcos@gmail.com');

INSERT INTO produtos (nome, slug, preco, estoque, marca, modelo, descricao, capa) VALUES
('Camisa Palmeiras 2026', 'camisa-palmeiras-2026', 349.90, 20, 'Puma', 'Torcedor Masculina', 'Camisa oficial do Palmeiras, verde, com escudo bordado.', 'https://picsum.photos/seed/palmeiras/600/400');
