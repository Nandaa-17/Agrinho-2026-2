// Dados educativos
const conteudo = {
    praticas: [
        {
            icon: "🌾",
            titulo: "Rotação de Culturas",
            descricao: "Alternar diferentes tipos de plantas no mesmo solo para melhorar fertilidade, reduzir pragas e manter o equilíbrio nutricional do solo."
        },
        {
            icon: "💧",
            titulo: "Irrigação Inteligente",
            descricao: "Usar sistemas de irrigação por gotejamento e sensores de umidade para economizar água e garantir o aproveitamento máximo."
        },
        {
            icon: "🌱",
            titulo: "Compostagem",
            descricao: "Transformar resíduos orgânicos em adubo natural, reduzindo desperdício e melhorando a qualidade do solo."
        },
        {
            icon: "🐝",
            titulo: "Polinização Natural",
            descricao: "Preservar abelhas e polinizadores naturais, essenciais para a reprodução das plantas e produção de alimentos."
        },
        {
            icon: "🌿",
            titulo: "Plantio Direto",
            descricao: "Plantar sem revolver o solo, mantendo a estrutura e a vida microbiana, economizando água e combustível."
        },
        {
            icon: "🛡️",
            titulo: "Controle Biológico",
            descricao: "Usar predadores naturais para controlar pragas, evitando pesticidas prejudiciais ao ambiente."
        }
    ],
    inovacoes: [
        {
            icon: "🤖",
            titulo: "Agricultura de Precisão",
            descricao: "Drones e sensores monitoram lavouras em tempo real, otimizando o uso de insumos e aumentando a produtividade."
        },
        {
            icon: "📱",
            titulo: "Apps Agrícolas",
            descricao: "Aplicativos móveis ajudam agricultores a monitorar clima, pragas, safras e tomar decisões baseadas em dados."
        },
        {
            icon: "🔬",
            titulo: "Melhoramento Genético",
            descricao: "Desenvolvimento de variedades de plantas mais resistentes, produtivas e adaptadas ao clima local."
        },
        {
            icon: "☀️",
            titulo: "Energia Renovável",
            descricao: "Painéis solares e energia eólica reduzem custos operacionais e a pegada de carbono das propriedades rurais."
        },
        {
            icon: "🌐",
            titulo: "Rastreabilidade Digital",
            descricao: "Blockchain e sistemas de registro rastreiam alimentos desde a produção até o consumidor, garantindo qualidade."
        },
        {
            icon: "🏡",
            titulo: "Agricultura Urbana",
            descricao: "Hortas em cidades aproximam o produtor do consumidor e reduzem emissões de transporte."
        }
    ],
    quiz: [
        {
            pergunta: "Qual é o principal benefício da rotação de culturas?",
            opcoes: [
                { texto: "Aumentar o preço dos produtos", correto: false },
                { texto: "Melhorar a fertilidade e reduzir pragas", correto: true },
                { texto: "Eliminar a necessidade de água", correto: false }
            ]
        },
        {
            pergunta: "O que é compostagem?",
            opcoes: [
                { texto: "Uso de pesticidas químicos", correto: false },
                { texto: "Transformação de resíduos orgânicos em adubo natural", correto: true },
                { texto: "Método de colheita mecanizada", correto: false }
            ]
        },
        {
            pergunta: "Qual tecnologia usa drones para monitorar lavouras?",
            opcoes: [
                { texto: "Agricultura de Precisão", correto: true },
                { texto: "Compostagem", correto: false },
                { texto: "Polinização Tradicional", correto: false }
            ]
        },
        {
            pergunta: "Por que é importante preservar abelhas nas lavouras?",
            opcoes: [
                { texto: "Para produzir mel comercial", correto: false },
                { texto: "São essenciais para polinizar plantas", correto: true },
                { texto: "Para controlar outras pragas", correto: false }
            ]
        }
    ]
};

// Carrega práticas sustentáveis
function carregarPraticas() {
    const container = document.getElementById('praticas-container');
    conteudo.praticas.forEach(pratica => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-icon">${pratica.icon}</div>
            <h3>${pratica.titulo}</h3>
            <p>${pratica.descricao}</p>
        `;
        container.appendChild(card);
    });
}

// Carrega inovações
function carregarInovacoes() {
    const container = document.getElementById('inovacoes-container');
    conteudo.inovacoes.forEach(inovacao => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-icon">${inovacao.icon}</div>
            <h3>${inovacao.titulo}</h3>
            <p>${inovacao.descricao}</p>
        `;
        container.appendChild(card);
    });
}

// Carrega quiz
function carregarQuiz() {
    const container = document.getElementById('quiz-content');
    
    conteudo.quiz.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.innerHTML = `
            <h3>Pergunta ${index + 1}: ${q.pergunta}</h3>
            ${q.opcoes.map((opcao, idx) => `
                <div class="quiz-option">
                    <label>
                        <input type="radio" name="question${index}" value="${idx}">
                        ${opcao.texto}
                    </label>
                </div>
            `).join('')}
        `;
        container.appendChild(questionDiv);
    });

    const button = document.createElement('button');
    button.className = 'quiz-submit';
    button.textContent = 'Enviar Respostas';
    button.onclick = verificarRespostas;
    container.appendChild(button);

    const resultDiv = document.createElement('div');
    resultDiv.id = 'quiz-result';
    resultDiv.className = 'quiz-result';
    container.appendChild(resultDiv);
}

// Verifica respostas do quiz
function verificarRespostas() {
    let acertos = 0;
    const total = conteudo.quiz.length;

    conteudo.quiz.forEach((q, index) => {
        const resposta = document.querySelector(`input[name="question${index}"]:checked`);
        if (resposta) {
            const indice = parseInt(resposta.value);
            if (q.opcoes[indice].correto) {
                acertos++;
            }
        }
    });

    const porcentagem = Math.round((acertos / total) * 100);
    const resultDiv = document.getElementById('quiz-result');
    
    if (porcentagem >= 75) {
        resultDiv.className = 'quiz-result show correct';
        resultDiv.innerHTML = `
            <h3>✅ Parabéns!</h3>
            <p>Você acertou ${acertos} de ${total} questões (${porcentagem}%)</p>
            <p>Você tem ótimos conhecimentos sobre práticas sustentáveis!</p>
        `;
    } else if (porcentagem >= 50) {
        resultDiv.className = 'quiz-result show correct';
        resultDiv.innerHTML = `
            <h3>✅ Bom resultado!</h3>
            <p>Você acertou ${acertos} de ${total} questões (${porcentagem}%)</p>
            <p>Continue estudando para melhorar ainda mais!</p>
        `;
    } else {
        resultDiv.className = 'quiz-result show incorrect';
        resultDiv.innerHTML = `
            <h3>⚠️ Continue aprendendo!</h3>
            <p>Você acertou ${acertos} de ${total} questões (${porcentagem}%)</p>
            <p>Revise o conteúdo e tente novamente!</p>
        `;
    }
}

// Gerencia formulário de contato
document.addEventListener('DOMContentLoaded', function() {
    carregarPraticas();
    carregarInovacoes();
    carregarQuiz();

    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigado pela sua mensagem! Entraremos em contato em breve.');
            form.reset();
        });
    }
});
