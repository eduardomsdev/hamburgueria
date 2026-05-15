# 🍔 Dudu's Burger House

Site institucional de uma hamburgueria fictícia com cardápio interativo e fluxo de pedido completo — do menu ao checkout com animação de confirmação.

---

## Visão Geral

**Dudu's Burger House** é um projeto front-end que simula o site de uma hamburgueria artesanal. O usuário navega pelo cardápio, seleciona um item, é direcionado para a página de pagamento e conclui o pedido com validação de formulário em tempo real e feedback visual animado.

---

## Funcionalidades

- **Cardápio responsivo** com 8 opções de hambúrgueres, fotos, descrição e preço
- **Modal de carrinho** acionado via CSS puro (`:target`) ao clicar em "Adicionar ao Carrinho"
- **Página de pagamento** com formulário completo (dados pessoais, endereço e cartão)
- **Validação em tempo real** campo a campo (e-mail, telefone, CEP, cartão, validade, CVV)
- **Animação de processamento** ao confirmar o pedido
- **Efeito de confete** + som de sucesso após aprovação do pagamento
- **Header fixo** (sticky) com navegação por âncoras
- **Layout responsivo** usando CSS Grid (`auto-fit / minmax`)

---

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estrutura e semântica das páginas |
| CSS3 | Layout Grid, animações, efeito hover, sticky header |
| JavaScript (Vanilla) | Validação de formulário, DOM, eventos, confete dinâmico |

---

## Estrutura do Projeto

```
Hamburgueria/
├── index.html          # Página principal — hero, cardápio e modal do carrinho
├── pagamento.html      # Página de checkout com formulário de pagamento
├── css/
│   ├── style.css       # Estilos da página principal
│   └── pagamento.css   # Estilos da página de pagamento
├── js/
│   └── pagamento.js    # Lógica de validação e animação de pagamento
└── imagens/            # Fotos dos hambúrgueres (webp, jpg, png)
```

---

## Cardápio

| Hambúrguer | Descrição | Preço |
|------------|-----------|-------|
| Clássico | Carne 180g, queijo, alface, tomate e molho especial | R$ 22,90 |
| Cheddar Bacon | Pão australiano, carne 200g, cheddar cremoso e bacon crocante | R$ 27,90 |
| Duplo Smash | Dois burgers smash 100g, cebola caramelizada e molho da casa | R$ 32,90 |
| Frango Crispy | Filé empanado, queijo, alface americana e molho especial | R$ 35,50 |
| X-Salada | Carne 120g, queijo, alface, tomate, maionese e ketchup | R$ 18,90 |
| X-Burger | Carne 120g, queijo prato ou cheddar, maionese e ketchup | R$ 16,90 |
| X-Tudo | Carne 150g, queijo, presunto, bacon, ovo, alface, tomate e muito mais | R$ 28,90 |
| X-Calabresa | Linguiça calabresa, queijo, cebola, alface e maionese | R$ 23,90 |

---

## Como Rodar

Não há dependências ou build. Basta abrir o arquivo diretamente no navegador:

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/hamburgueria.git

# Abra no navegador
cd hamburgueria
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

> Ou abra com a extensão **Live Server** no VS Code para hot reload.

---

## Fluxo do Usuário

```
Página Inicial (index.html)
    │
    ├── Navega pelo cardápio
    │
    ├── Clica em "Adicionar ao Carrinho"
    │       └── Modal aparece (CSS :target)
    │
    └── Clica em "Ir para Pagamento"
            │
            └── pagamento.html
                    │
                    ├── Preenche dados pessoais, endereço e cartão
                    ├── Validação em tempo real (blur + input)
                    └── Confirma pagamento
                            └── Animação de loading (2s)
                                    └── Confete + mensagem de sucesso ✅
```

---

## Contato

**Dudu's Burger House** — Teresina, PI  
📍 Rua Demerval Lobão, 123  
☎ (89) 99988-2297

---

*Projeto desenvolvido por Eduardo Martins Da Silva.*
