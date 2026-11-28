# Condecta — Protótipo 0.1.0

Aplicativo demonstrativo de comunicação e convivência em condomínios residenciais.

**Projeto acadêmico:** Análise e Desenvolvimento de Sistemas — 4º semestre, Faculdade Senac Ceará.

## O que funciona nesta versão

- Painel inicial e navegação entre módulos.
- Lista e busca de comunicados.
- Criação de solicitações de manutenção (memória temporária).
- Simulação de reservas de áreas comuns.
- Confirmação de presença em eventos.
- Informações de sustentabilidade.
- Inscrição demonstrativa em ações comunitárias.
- Lista, busca e publicação de achados e perdidos (memória temporária).
- Página de perfil demonstrativo.

**Atenção:** os exemplos de moradores, eventos e avisos são fictícios. Não existe login real, servidor ou banco de dados nesta versão. As alterações são perdidas ao reiniciar.

## Requisitos

- Node.js 20.19.4 ou superior (LTS recomendada)
- VS Code e Git
- Aplicativo Expo Go compatível com SDK 54 no iPhone ou Android.

## Rodar pelo VS Code

1. Descompacte e abra a pasta `Condecta_Prototipo_v0.1` no VS Code.
2. Abra **Terminal > Novo Terminal**.
3. Digite:

```bash
npm install
npx expo start
```

4. Escaneie o QR Code com o Expo Go. No iPhone, instale o Expo Go pela App Store; a versão da loja permite SDK 54. Expo Go em iPhone pode exigir login na mesma conta Expo usada no terminal (`npx expo login`).
5. Celular e computador devem estar, preferencialmente, na mesma rede Wi-Fi. Se necessário, tente `npx expo start --tunnel`.

## Git — primeiro commit

```bash
git init
git add .
git commit -m "feat: prototipo inicial Condecta"
```

Se for o primeiro uso do Git e ele solicitar nome e email, configure com suas credenciais do GitHub antes do commit.

## Onde alterar os arquivos

- `App.tsx`: navegação, telas e interações.
- `src/theme.ts`: paleta de cores.
- `src/data.ts`: conteúdos de exemplo e tipos TypeScript.
- `assets/condecta-mark.png`: símbolo visual do projeto (extraído da arte conceitual já criada).

## Próximos passos

1. Validar visual e navegação com a equipe.
2. Criar autenticação de moradores e administração.
3. Integrar Supabase/PostgreSQL com políticas de acesso por condomínio.
4. Implementar reservas reais com datas e prevenção de conflitos.
5. Realizar testes com moradores voluntários, com autorização e atenção à LGPD.
6. Preparar build e repositório comercial após definir a marca.

O nome "Condecta" é provisório até a verificação de viabilidade de marca. O protótipo não deve ser usado para armazenar dados pessoais reais.
