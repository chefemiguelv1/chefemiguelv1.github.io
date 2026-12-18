# Lançamento do site Miguel Castro e Silva

Tudo o que muda no dia em que o site passa para o domínio final.

## 1. Morada, Google e estatísticas: `site.config.json`

```json
{
  "url": "https://www.miguelcastrosilva.com",
  "live": true,
  "umami": "ID-DO-SITE-NO-UMAMI"
}
```

- `url`: o domínio final. Muda sozinho o endereço oficial (canonical), as versões PT/EN (hreflang), as pré-visualizações para WhatsApp e Facebook, os dados para o Google (JSON-LD), o `sitemap.xml` e o `robots.txt`.
- `live`: com `false`, o Google não indexa (é assim na cópia de testes). Com `true`, o site fica aberto ao Google e o `robots.txt` indica o mapa do site.
- `umami`: o ID do site no Umami (estatísticas sem cookies). Vazio, não há script nenhum.

Depois: `npm run build` e copiar a pasta `dist/` para o alojamento.

## 2. Estatísticas de visitas (Umami)

1. Criar conta grátis em https://cloud.umami.is (MA Webs), "Add website", domínio final.
2. Copiar o "Website ID" para `umami` em `site.config.json`.
3. Acrescentar à política de privacidade (ponto 8) e à de cookies (ponto 2) uma linha deste tipo:
   "Usamos o Umami para contar visitas de forma anónima. Não usa cookies, não guarda o endereço IP e não segue o visitante noutros sites."
4. Atualizar a data de "última atualização" das duas páginas.

Como o Umami não usa cookies, não é preciso aviso de cookies.

## 3. Alojamento (cPanel): `public/.htaccess`

- Já leva os redirecionamentos das 29 páginas do WordPress antigo para as secções novas.
- Tirar o `#` das linhas do HTTPS quando o certificado estiver ativo.
- Tirar o `#` das linhas do `www` se o domínio final for `www.miguelcastrosilva.com`.

## 4. Formulário

- `public/contacto.php` envia para cook@decastro.pt.
- Fazer UM teste com o email da MA Webs (mudar `TO` no ficheiro, enviar, confirmar que chega, voltar a pôr cook@decastro.pt). Não enviar testes para a Melody.
- Atualizar a frase do ponto 6 da política de privacidade sobre onde ficam os dados, conforme o alojamento.

## 5. Limpeza antes de copiar

- Tirar de `public/` a pasta `design-v5` (proposta antiga).
- Confirmar se `public/cartao` ainda faz falta (página do QR code do cartão).

## 6. Depois de publicar

- Google Search Console: adicionar o domínio e enviar `https://DOMINIO/sitemap.xml`.
- Abrir 3 ou 4 moradas antigas (por exemplo /biografia/, /casario/, /livros/) e confirmar que vão para o sítio certo.
- Ver o site no telemóvel e no PC no domínio verdadeiro.
