# Painel do site (endereço: seusite/?admin)

1. Crie um projeto no Supabase (separado do site do retiro).
2. Em SQL Editor, rode `supabase/setup.sql`. Antes, acrescente os e-mails da liderança:
   `insert into public.admins values ('email@gmail.com');`
3. Em Authentication, ative o provedor Google e, em URL Configuration, adicione o endereço do site com `/?admin` nas Redirect URLs.
4. Copie `.env.example` para `.env.local` e preencha com a URL e a chave anon (pública). Na Vercel, crie as mesmas variáveis e publique de novo.
5. Entre em `/?admin`, edite e clique em Salvar. O primeiro salvamento grava os dados atuais no banco.

## Programação de cultos
Rode também `supabase/cultos.sql` no SQL Editor (cria a tabela com o ano todo). No painel, em Cultos > Editar: cadastre as congregações, ajuste o modelo semanal e use "Gerar o ano". O site mostra só os próximos 15 dias.
