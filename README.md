# IZZY_HANDBOOK

Стандарт ведения документации и работы с ИИ-агентом в репозитории. Не зависит от стека и компании.

| Файл                                                               | Что внутри                                                                            |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| [PHILOSOPHY.md](PHILOSOPHY.md)                                     | Три слоя, 12 принципов с причинами и проверками, приёмы, которые не сработали         |
| [ADOPTION.md](ADOPTION.md)                                         | Как привести существующий репо к стандарту, приёмка, обновление стандарта             |
| [templates/AGENTS.md](templates/AGENTS.md)                         | Вход для агентов и людей: команды, инварианты, точки остановки, протокол работы       |
| [templates/CLAUDE.md](templates/CLAUDE.md)                         | Специфика Claude Code поверх `AGENTS.md`                                              |
| [templates/docs/README.md](templates/docs/README.md)               | Индекс документации репо                                                              |
| [templates/docs/CONTRIBUTING.md](templates/docs/CONTRIBUTING.md)   | Правила ведения документации репо: типы, когда обновлять, handoff                     |
| [templates/task-card.md](templates/task-card.md)                   | Карточка задачи для начала сессии                                                     |
| [templates/.claude/settings.json](templates/.claude/settings.json) | Минимальные настройки Claude Code: память выключена, запрет force-push и обхода хуков |
| [tools/linkcheck.mjs](tools/linkcheck.mjs)                         | Битые ссылки и якоря во всех `.md` репо                                               |
| [tools/factcheck.mjs](tools/factcheck.mjs)                         | Факты старых документов, которых нет в новых, после переписывания                     |

Шаблоны копируются в репо, а не подключаются ссылкой. Каждый репо самодостаточен. Скрипты из `tools/`
нужны только при приведении репо к стандарту и запускаются из справочника (Node 18+).
