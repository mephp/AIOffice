# Configurações, idioma, tema e integrações MCP

## Abrir as configurações

O botão de configurações no canto inferior esquerdo da Home abre o painel: Modelo de IA, Geral, Integrações e Sobre.

![Configurações ▸ Geral: idioma, tema e salvamento automático](img/settings-general.png)


## Idioma

- As configurações oferecem **23 idiomas de interface**: inglês, chinês simplificado, japonês, coreano, francês, alemão, espanhol, tailandês, indonésio, russo, árabe, português, italiano, polonês, tcheco, neerlandês, malaio, hebraico, híndi, chinês tradicional, vietnamita, turco e húngaro.
- A troca aplica-se de imediato e persiste; e a barra de menus do sistema é reconstruída com o novo idioma.

## Tema

Claro / Escuro / Seguir o Sistema. O modo Seguir o Sistema acompanha a aparência do sistema operacional, e os editores mudam de aparência em sincronia sem cintilação.

## Geral

- **Posição da barra lateral de IA** (esquerda ou direita), **Tamanho do texto do painel de IA** e **Verificação ortográfica no chat de IA**.
- **Abrir o painel de IA em novos documentos** — desativado, um novo documento começa com o painel recolhido, a um clique de distância.
- **Salvar automaticamente todos os documentos** ativa a gravação automática por padrão em todos os editores; continua a poder desativá-la para uma janela.
- **Pastas excluídas** — os arquivos nessas pastas ficam fora de recentes, pesquisa e restauração de sessão.
- **Local de salvamento** com o botão **Alterar** e **App padrão para documentos do Office** para reservar .docx / .xlsx / .pptx ao GenOffice.

## Sobre

- **Versão**, a ligação do projeto ao GitHub e um botão **Dar uma estrela no GitHub**.
- **Canal de atualização**: Estável ou Beta. Alterá-lo tem efeito imediato e verifica se existe uma atualização; não reverte uma instalação Beta para Estável.

## Associações de aplicativos padrão

As Configurações podem registrar o GenOffice como o aplicativo que abre arquivos .docx / .xlsx / .pptx / .pdf e semelhantes (registro de aplicativo padrão no sistema; confirme quando for solicitado).

## Avisos de software de terceiros e atualizações

- Ajuda ▸ Avisos de software de terceiros: o inventário completo das licenças de código aberto que acompanha o aplicativo.
- Ajuda ▸ Procurar atualizações…: inicia uma verificação manual; e se houver uma versão mais recente, o GenOffice propõe a instalação.

## Integração MCP (para usuários avançados / clientes de IA)

**Integrações** é o painel que liga o GenOffice a um agente de programação, e tem o seu próprio artigo: Ligar um agente de programação. A versão curta — escolha um caminho (a linha de comandos, ou MCP), siga essa seção e depois inicie uma conversa nova e pergunte.

![Configurações ▸ Integrações: os três passos, depois as linhas de competências e as opções de MCP](img/settings-integrations.png)

Em **Servidor HTTP local**, o aplicativo também pode arrancar o servidor por si — um interruptor de ativação e uma porta —, enquanto **Avançado** acrescenta o URL de verificação de integridade e o arquivo de registro, em vez de o deixar ao assistente. Escuta apenas em localhost.

## Folha de referência da linha de comandos

| Comando            | O que faz                    |
| ------------------ | ---------------------------- |
| `genoffice <file>` | abrir um arquivo             |
| `genoffice mcp`    | iniciar o servidor MCP local |
| `genoffice --help` | todos os comandos e opções   |
