# 🚀 Guia de Desenvolvimento

## Como Executar Localmente

### Opção 1: Abrir diretamente no navegador
1. Navegue até a pasta do projeto
2. Clique duplo em `index.html` (ou arraste para o navegador)

### Opção 2: Usar um servidor local (recomendado)

**Python 3:**
```bash
python -m http.server 8000
```
Depois acesse: http://localhost:8000

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Live Server (VS Code):**
- Instale a extensão "Live Server"
- Clique direito em `index.html` → "Open with Live Server"

---

## 📁 Estrutura dos Arquivos

```
├── index.html              # Página principal da aplicação
├── css/
│   └── styles.css          # Estilos e responsividade
├── js/
│   └── script.js           # Lógica e interatividade
├── data/
│   └── content.json        # Dados estruturados
├── images/                 # Imagens (a adicionar)
├── README.md               # Documentação principal
├── DESENVOLVIMENTO.md      # Este arquivo
└── .gitignore              # Arquivos ignorados pelo Git
```

---

## 🎨 Personalizações Sugeridas

### 1. **Adicionar Imagens**
Crie uma pasta `images/` e adicione:
- Logo da escola/projeto
- Imagens de práticas sustentáveis
- Fotos de agricultores locais
- Gráficos sobre sustentabilidade

### 2. **Expandir Conteúdo**
Edite `js/script.js` para adicionar:
- Mais práticas sustentáveis
- Mais inovações
- Mais questões do quiz
- Seções específicas regionais

### 3. **Cores e Tema**
Edite as variáveis CSS em `css/styles.css`:
```css
:root {
    --primary-color: #2d5016;      /* Verde principal */
    --secondary-color: #6ba82f;    /* Verde secundário */
    --accent-color: #f39c12;       /* Destaque */
}
```

### 4. **Adicionar Mais Seções**
- Depoimentos de agricultores
- Estudos de caso
- Vídeos educativos
- Fórum de discussão
- Calculadora de pegada de carbono

---

## 📱 Recursos de Responsividade

O site é totalmente responsivo e funciona em:
- ✅ Desktop
- ✅ Tablets
- ✅ Smartphones

Teste redimensionando a janela do navegador!

---

## 🔒 Boas Práticas de Desenvolvimento

1. **Código Limpo**: Mantenha o código bem indentado e comentado
2. **Acessibilidade**: Use alt-text em imagens e labels em formulários
3. **Performance**: Comprima imagens e otimize o CSS
4. **Testes**: Teste em diferentes navegadores
5. **Documentação**: Mantenha este arquivo atualizado

---

## 🚀 Próximos Passos

- [ ] Adicionar imagens relevantes
- [ ] Expandir conteúdo educativo
- [ ] Criar base de dados de usuários (com backend)
- [ ] Implementar certificados interativos
- [ ] Adicionar multi-idioma (Português/Inglês)
- [ ] Melhorar SEO para buscadores
- [ ] Criar versão mobile app

---

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto, abra uma issue no GitHub ou entre em contato através do formulário na página de contato.

---

**Desenvolvido para o Concurso Agrinho 2026** 🌱
