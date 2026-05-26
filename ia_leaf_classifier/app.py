import streamlit as st
import numpy as np
from PIL import Image

st.set_page_config(
    page_title="Agro Forte IA",
    page_icon="🌿",
    layout="centered"
)

st.title("Agro Forte - Classificador de Doenças em Folhas")
st.markdown(
    "Detecte se uma folha está saudável ou doente e receba uma recomendação de tratamento sustentável."
)

st.write("### Como usar")
st.write(
    "1. Faça upload de uma foto de folha (soja, tomate, milho etc.).\n"
    "2. Aguarde a análise.\n"
    "3. Veja o diagnóstico e a sugestão de manejo biológico."
)

uploaded_file = st.file_uploader("Envie a imagem da folha", type=["png", "jpg", "jpeg"])

if uploaded_file:
    image = Image.open(uploaded_file).convert("RGB")
    st.image(image, caption="Imagem enviada", use_column_width=True)

    st.write("### Resultado da Análise")

    def mock_classify_leaf(image: Image.Image) -> dict:
        img_array = np.array(image.resize((128, 128)))
        brightness = img_array.mean()
        if brightness < 120:
            return {
                "status": "Doente",
                "confidence": 0.84,
                "recommendation": (
                    "A folha apresenta sinais de deficiência ou doença. "
                    "Considere insumos biológicos, como biofertilizantes e controle biológico com inimigos naturais."
                )
            }
        return {
            "status": "Saudável",
            "confidence": 0.91,
            "recommendation": (
                "A folha parece estar em bom estado. "
                "Mantenha a rotação de culturas e práticas de irrigação inteligente para preservar a saúde da planta."
            )
        }

    result = mock_classify_leaf(image)
    st.subheader(result["status"])
    st.metric(label="Confiança estimada", value=f"{result['confidence']*100:.0f}%")
    st.write(result["recommendation"])

    st.info(
        "Este protótipo usa uma classificação de demonstração. Para um modelo real, integre um modelo treinado com TensorFlow ou PyTorch e dados de folhas rotuladas."
    )
else:
    st.warning("Por favor, envie uma imagem para começar a análise.")
