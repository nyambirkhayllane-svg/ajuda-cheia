# AjudaCheia 🇲🇿

Uma aplicação mobile-first de resposta comunitária às cheias em Moçambique, criada para a categoria **3 — SOS / Reunião** do Hackathon Cursor.

## O que funciona

- Publicação de pedidos SOS com localização, contacto, número de pessoas, urgência e necessidades.
- Persistência local: o pedido continua guardado no aparelho quando a rede falha.
- Rede de voluntários: filtros por necessidade e confirmação de ajuda ponta a ponta.
- Reencontro familiar: pesquisa por nome, bairro ou abrigo; registo de desaparecidos e contacto com o ponto de apoio.
- Interface totalmente em Português, responsiva e leve, sem mapas, imagens ou bibliotecas pesadas.
- PWA instalável, com cache offline e indicador do estado da ligação.

## Executar

```bash
npm install
npm run dev
```

Para verificar a versão de produção:

```bash
npm run build
npm run preview
```

## Demonstração de 3 minutos

1. **Problema (20s):** durante uma cheia, famílias isoladas precisam sinalizar necessidades e familiares perdem contacto.
2. **SOS (55s):** abrir “Pedir ajuda”, preencher localização, escolher água/abrigo, indicar urgência e enviar. Mostrar o protocolo criado e o pedido guardado.
3. **Resposta (45s):** abrir “Ajudar”, filtrar pedidos urgentes, escolher um pedido e confirmar apoio com nome e telefone.
4. **Reencontro (40s):** pesquisar “Amélia”, abrir o registo e mostrar como contactar o ponto de apoio; depois mostrar o formulário de desaparecido.
5. **Resiliência (20s):** desligar a rede, atualizar a aplicação e mostrar o modo offline e os dados preservados.

## Requisitos do desafio

| Requisito | Implementação |
| --- | --- |
| Categoria 3 — SOS / Reunião | Fluxos funcionais de SOS, necessidades, voluntariado, doações e reencontro |
| Mobile-first | Navegação inferior, formulários e cartões adaptados a ecrãs pequenos |
| Ligação 3G lenta | Zero dependências de UI, sem imagens pesadas, assets mínimos e PWA offline |
| Português | Toda a experiência e os estados estão em Português |
| Demonstração funcional | Roteiro acima cobre dois fluxos completos, não apenas slides |
| Repositório público | Publicar este projeto num repositório público antes da submissão |
| Pitch de 3 minutos | Roteiro pronto acima |
| Construído no Cursor | A equipa deve anexar à submissão uma captura real do painel do Cursor usado durante o trabalho |

> Nota: a captura do Cursor e a publicação do repositório são ações externas da equipa e precisam ser concluídas no momento da submissão.
