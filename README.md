# Sementes Maná — aplicação com Supabase

## O que foi preparado
- Login por e-mail e senha usando Supabase Auth.
- Escolha do módulo no login (Etiquetas ou Folhetos).
- Logo no cabeçalho e favicon.
- Dados dos lotes fora do HTML e centralizados na tabela `public.lotes`.
- Registro de emissões na tabela `public.emissoes`.
- Migração inicial de 1014 lotes da planilha padrão de Folhetos.
- Importação de planilha nos módulos preparada para persistir os lotes no Supabase.

## 1. Criar o banco
1. Crie um projeto no Supabase.
2. Abra SQL Editor > New query.
3. Cole e execute todo o conteúdo de `supabase/schema.sql`.
4. Em Authentication > Users, crie os usuários autorizados com e-mail e senha.
5. Para liberar importação/atualização de lotes a um usuário, execute:
   `update public.profiles set role='admin' where id='UUID_DO_USUARIO';`

A tabela `auth.users` do Supabase armazena e valida as senhas. Não crie uma tabela de senhas própria.

## 2. Configurar a aplicação
1. Instale Node.js 20 ou superior.
2. Copie `.env.example` para `.env`.
3. No `.env`, informe:
   - `VITE_SUPABASE_URL`: Project URL do Supabase.
   - `VITE_SUPABASE_ANON_KEY`: chave pública anon/publishable do projeto.
4. Não use a chave `service_role` no frontend.
5. No terminal, dentro desta pasta, execute:
   ```bash
   npm install
   npm run dev
   ```

## 3. Publicar
Execute `npm run build`; os arquivos finais ficam em `dist/`. Publique o conteúdo de `dist/` em um host estático (Vercel, Netlify ou GitHub Pages). O projeto está configurado com caminhos relativos para funcionar também em repositórios GitHub Pages. Configure no Supabase Authentication > URL Configuration a URL do site publicado em Site URL e Redirect URLs.

## Observações importantes
- O login depende de usuários previamente criados no Supabase. O cadastro público não é oferecido pela tela.
- A consulta de lotes é permitida a qualquer usuário autenticado. Inserção/atualização de lotes é restrita a perfil `admin` por RLS.
- Os HTMLs dos módulos preservam a geração atual de PDFs e o layout original; a base embutida foi retirada e os lotes chegam da aplicação autenticada via `postMessage`.
- O histórico de emissões é salvo na tabela `emissoes`. A captura de lote no módulo Folhetos pode ser refinada caso queira guardar também o lote digitado no evento de impressão.
- O banco de dados do Supabase não é criado remotamente por este pacote: execute o script SQL no seu projeto para criar tabelas, políticas e carregar os dados.