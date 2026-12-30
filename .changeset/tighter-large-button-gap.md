---
"@destinygg/libstiny-react": minor
---

Button: the `lg` size now puts 8px between an icon and its label, down from 16px, matching `sm` and `md`. Large buttons with an icon get 8px narrower. If you were overriding the gap with `className="gap-2"`, you can drop it; to keep the old spacing, pass `className="gap-4"`.
