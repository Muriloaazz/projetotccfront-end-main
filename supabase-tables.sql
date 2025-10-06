-- Execute este SQL no Supabase SQL Editor

-- Tabela Cadastro
CREATE TABLE public.Cadastro (
    IdCliente SERIAL PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL,
    CPF CHAR(11) UNIQUE NOT NULL,
    Email VARCHAR(150) UNIQUE,
    Telefone VARCHAR(20),
    DataNascimento DATE,
    Endereco VARCHAR(200)
);

-- Tabela Login
CREATE TABLE public.Login (
    ClienteID SERIAL PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL,
    Email VARCHAR(150) UNIQUE NOT NULL,
    DataCadastro TIMESTAMP DEFAULT NOW()
);

-- Tabela Senha
CREATE TABLE public.Senha (
    ClienteID SERIAL PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL,
    Email VARCHAR(150) UNIQUE NOT NULL,
    Senha VARCHAR(255) NOT NULL,
    DataCadastro TIMESTAMP DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.Cadastro ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.Login ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.Senha ENABLE ROW LEVEL SECURITY;

-- Políticas básicas (permitir todas as operações por enquanto)
CREATE POLICY "Enable all operations for Cadastro" ON public.Cadastro FOR ALL USING (true);
CREATE POLICY "Enable all operations for Login" ON public.Login FOR ALL USING (true);
CREATE POLICY "Enable all operations for Senha" ON public.Senha FOR ALL USING (true);