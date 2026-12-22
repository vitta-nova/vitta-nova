VITTA NOVA — VIDA EM ORDEM
Versão inicial 0.1

O que já funciona:
- Navegação entre Início, Tarefas, Finanças e Metas.
- Criar, concluir e excluir tarefas.
- Registrar entradas e saídas e calcular saldo.
- Criar metas e avançar o progresso.
- Salvar os dados localmente no navegador.
- Estrutura PWA com manifesto e service worker.

IMPORTANTE:
1. Os dados ficam neste navegador/dispositivo. Ainda não existe sincronização entre celular e computador.
2. Esta versão é um protótipo funcional, não uma versão pronta para comercialização.
3. Não use dados bancários, senhas ou informações sensíveis.
4. Para instalar como aplicativo, publique em um endereço HTTPS. Abrir index.html diretamente não habilita a instalação PWA.

Como testar no Linux Mint:
- Extraia a pasta.
- Abra um terminal dentro dela.
- Execute: python3 -m http.server 8000
- No notebook, abra: http://localhost:8000
- Para parar o servidor, volte ao terminal e pressione Ctrl+C.

Para testar no celular na mesma rede Wi-Fi:
- Descubra o IP local do notebook com: hostname -I
- No navegador do celular, abra http://IP-DO-NOTEBOOK:8000
- A instalação PWA completa exige HTTPS; para isso, depois publicaremos o projeto no GitHub Pages.

Próximas etapas:
- Refinar a identidade visual e acessibilidade.
- Adicionar calendário e filtros.
- Criar contas e sincronização com banco de dados seguro.
- Planejar recursos gratuitos e premium.
- Só então configurar pagamentos e lançamento.
