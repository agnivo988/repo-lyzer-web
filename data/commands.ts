export const commands = {
  help: `Available commands:

about      - About Repo-lyzer
features   - List features
analyze    - Demo analysis
compare    - Demo comparison
stats      - Live repo stats (demo)
roadmap    - Upcoming features
version    - Repo-lyzer version
ascii      - Repo-lyzer ASCII animation
theme      - Change theme
install    - Installation steps
github     - GitHub repository
discord    - Discord server
clear      - Clear terminal
exit       - Exit message`,

  about: `Repo-lyzer
Author: Agniva Mukherjee

A CLI tool to analyze and compare GitHub repositories.`,

  features: `✔ Repository structure analysis
✔ Language statistics
✔ Compare two repositories
✔ Clean CLI output
✔ Open-source
✔ Fast Go-based execution
✔ Terminal-first UX`,

  analyze: `Analyzing repository...

Languages:
- Go: 62%
- JavaScript: 25%
- Markdown: 13%

Total Files: 142`,

  compare: `Comparing repositories...

Repo A: Better documentation
Repo B: More optimized code`,

  stats: `Live Stats (demo):

★ Repositories analyzed: 1,248
★ Avg analysis time: 0.9s
★ Supported languages: 30+
★ Active contributors: 7`,

  roadmap: `Roadmap:

• AI-powered insights
• Dependency graph visualization
• GitHub Actions integration
• Web dashboard
• Plugin system`,

  version: `Repo-lyzer v1.0.6
Go version: 1.22
License: MIT`,

  install: `Installation:

go install github.com/agnivo988/Repo-lyzer@latest`,

  github: `https://github.com/agnivo988/Repo-lyzer`,

  discord: `Join us:
https://discord.gg/VSVAsr5X`,

  exit: `Session terminated.
Have a great day!`,

  /* ASCII animation frames (handled specially) */
  ascii: [
    `   ██████╗ ███████╗██████╗  ██████╗
   ██╔══██╗██╔════╝██╔══██╗██╔═══██╗
   ██████╔╝█████╗  ██████╔╝██║   ██║
   ██╔══██╗██╔══╝  ██╔═══╝ ██║   ██║
   ██║  ██║███████╗██║     ╚██████╔╝
   ╚═╝  ╚═╝╚══════╝╚═╝      ╚═════╝

   Repo-lyzer`,

    `   ░█████╗ ░█████╗ ░█████╗ ░█████╗
   ██╔══██╗██╔══██╗██╔══██╗██╔══██╗
   ███████║███████║███████║███████║
   ██╔══██║██╔══██║██╔══██║██╔══██║
   ██║  ██║██║  ██║██║  ██║██║  ██║
   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝

        Analyzing Repos...`,

    `   ██████╗ ███████╗██████╗  ██████╗
   ██╔══██╗██╔════╝██╔══██╗██╔═══██╗
   ██████╔╝█████╗  ██████╔╝██║   ██║
   ██╔══██╗██╔══╝  ██╔═══╝ ██║   ██║
   ██║  ██║███████╗██║     ╚██████╔╝
   ╚═╝  ╚═╝╚══════╝╚═╝      ╚═════╝

        Done ✓`,
  ],
};
