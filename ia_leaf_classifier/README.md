# Agro Forte - Classificador de Doenças em Folhas

Um protótipo de aplicativo em Streamlit para classificação de folhas usando visão computacional. Ideal para demonstrar um projeto de IA no tema "Agro Forte, Futuro Sustentável".

## O que faz
- Permite upload de imagem de folha
- Exibe a imagem enviada
- Apresenta um diagnóstico de saudável ou doente
- Oferece uma recomendação de manejo biológico

## Tecnologias
- Python
- Streamlit
- NumPy
- Pillow
- OpenCV (para processamento de imagem)
- TensorFlow (para modelo real futuro)

## Como rodar
1. Crie um ambiente virtual:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
2. Instale as dependências:
   ```bash
   pip install -r requirements.txt
   ```
3. Execute o app:
   ```bash
   streamlit run app.py
   ```

## Próximos passos
- Treinar um modelo com imagens rotuladas de folhas saudáveis e doentes
- Substituir a função de classificação por inferência de modelo real
- Adicionar interface para histórico de análises
