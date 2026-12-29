type Block =
  | { kind: "paragraph"; text: string; strong?: boolean }
  | { kind: "list"; items: string[] }
  | { kind: "comparison" }
  | { kind: "meme"; variant: "hacker" | "bootloader" };

type Chapter = { id: string; title: string; blocks: Block[] };

const paragraphs = (text: string): Block[] =>
  text.trim().split(/\n\s*\n/).map((text) => ({ kind: "paragraph", text }));
const bold = (text: string): Block => ({ kind: "paragraph", text, strong: true });

export const chapters: Chapter[] = [
  {
    id: "a-failed-hacker", title: "A Failed Hacker", blocks: [
      ...paragraphs(`To be very honest, I didn't start using Linux because of its performance, privacy, open-source philosophy or anything like that.

I just wanted to hack stuff. XD

I was in Class 8 when I got interested in ethical hacking and discovered Kali Linux. Back then, I didn't have AI assistants to explain things. It was just me, YouTube videos and some random articles on the internet.

Somehow, I managed to install Kali Linux, started experimenting with tools like Metasploit and failed badly at exploiting my own device. Lol.

Well, at least I managed to install Linux.`),
      { kind: "meme", variant: "hacker" },
      ...paragraphs(`Little did I know that this random curiosity about ethical hacking would turn into an eight-year journey with Linux.

I eventually uninstalled Kali, but my curiosity about Linux never really went away.`),
    ],
  },
  {
    id: "distro-hopping", title: "The Distro-Hopping Rabbit Hole", blocks: paragraphs(`Kali, Linux Mint, Ubuntu, Fedora, Garuda and eventually Arch Linux.

If you're wondering why I switched so many distributions, the answer is pretty simple.

Dude, they looked cool in YouTube videos.

There wasn't some sophisticated technical reason behind every switch. Sometimes, I'd see someone's beautiful desktop setup and immediately want something similar on my machine.

For those unfamiliar with Linux, Linux itself is technically a kernel — the core that manages hardware and system resources. Distributions like Ubuntu and Arch build a complete, usable operating system around it, each with its own software, update policy and interface.

Think of them as different cars built around the same underlying engine technology.

And the interesting part? You can also change how your desktop looks without necessarily changing your distribution.

GNOME, KDE Plasma and Cinnamon are desktop environments, not separate operating systems.

Something I probably should've understood before spending years distro-hopping. XD

But honestly, I don't regret it. Experimenting with different distributions helped me understand what I actually wanted from my computer.`),
  },
  {
    id: "i-use-arch", title: "I Use Arch, BTW", blocks: paragraphs(`I've been using Arch Linux for the past two years.

Even my fascination with Arch was partly influenced by those ridiculously beautiful Hyprland customizations on the internet. Hyprland automatically arranges your windows into tiles and lets you customize how your desktop behaves. The animations, transparent windows and custom status bars looked amazing.

But eventually, it became a bit too much for me.

So, after exploring all those customization possibilities, I'm finally settled on Arch Linux with GNOME.

It's minimal, clean, and I genuinely like it.

And before some Arch purist asks, yes, I used archinstall, the guided installer. XD

Performance and control are two of my biggest reasons for sticking with Linux. Arch gives me a minimal starting point, and I get to decide what goes on my machine. My setup has Pacman for the official software repositories and Yay for the AUR, where the community shares package-building recipes. Installing software is one of the things I appreciate about Arch.

But that doesn't mean I spend my entire day configuring my desktop.

At some point, you realize that your computer is supposed to help you do your work, not become another full-time project.

Having the freedom to customize everything doesn't mean you necessarily have to.`),
  },
  {
    id: "breaking-shit", title: "Breaking Shit and Learning From It", blocks: [
      ...paragraphs(`My Linux journey hasn't been smooth at all.

I've encountered GRUB errors, messed up bootloaders, lost data and broken my system so many times. If you're wondering what a bootloader is, it's the software that helps load your operating system when you turn on your computer. Mess that up, and getting back into your system becomes a whole different adventure.

The irony is that I hated Windows because of its crashes and errors, only to switch to an operating system where I sometimes introduced the errors myself.

Lol.`),
      { kind: "meme", variant: "bootloader" },
      ...paragraphs(`But there's something valuable about going through those experiences.

When something breaks, you experiment, search for solutions and try different approaches. Sometimes, you break another thing while trying to fix the first thing. That's part of the process.

One thing Linux has taught me is that you need to grind a lot to become a better version of yourself. There are going to be countless hit-and-trial attempts before you actually get good at something.

And I think that applies to much more than just Linux.

Whether it's programming, engineering or learning something completely unfamiliar, you can't expect to become good at it without getting your hands dirty.

Just take backups before getting your hands too dirty.

Trust me on that one.`),
    ],
  },
  {
    id: "the-terminal", title: "My Love for the Terminal", blocks: paragraphs(`If someone asked me what I'd miss the most about Linux, it would definitely be the terminal.

There's something genuinely satisfying about the feeling of directly communicating with your computer.

You type an instruction, your computer responds, and you can see what's happening.

Sometimes it does exactly what you want. Sometimes it throws an error and humbles you. XD

Technically, there are several layers between your terminal and the actual hardware. But the experience of interacting with your computer through commands feels different.

My terminal setup is pretty simple: Bash to interpret my commands, Starship for the prompt, Fastfetch to show system information and ripgrep for searching through text or code. Nothing particularly fancy, but I like it.

I can install software, inspect what my system is doing or run development tools without going through a bunch of graphical menus.

And no, I'm not against graphical applications.

I'm not going to watch a movie through the terminal just to prove that I'm a Linux user.

That's fucking unnecessary.

I simply love having the option to interact with my machine in a more explicit and programmable way.`),
  },
  {
    id: "developer-life", title: "My Life as a Developer on Linux", blocks: paragraphs(`As someone pursuing Applied AI Engineering, Linux fits quite naturally into my development workflow.

My setup includes VS Code and Codex for development, Git for version control, uv for Python environments and Docker for running applications in containers. I also have CUDA and cuDNN installed for NVIDIA GPU workloads, which are especially relevant to what I'm studying.

I'm still learning how to build and deploy AI applications properly, and being comfortable with Linux helps. It's one less unfamiliar thing to deal with when a project eventually has to run on a Linux server instead of my laptop.

But using Linux doesn't automatically make you a good programmer.

Installing Arch, having a beautiful terminal and customizing your desktop won't magically improve your understanding of code.

You still need to put in the work.

Linux is a tool that complements my journey as a developer, not a replacement for the skills I need to develop.`),
  },
  {
    id: "linux-outside-programming", title: "Linux Outside Programming", blocks: [
      ...paragraphs(`There's a common misconception that Linux is only meant for programmers, hackers and people who enjoy staring at terminals all day.

That's bullshit.

My Linux machine isn't exclusively a development workstation. It's also my everyday computer and gaming machine.

I've got Spotify, Discord, Telegram, WhatsApp, Chrome, Steam, Lutris and plenty of other applications installed.

And speaking of gaming, I've played quite a few games on Arch:`),
      { kind: "list", items: ["GTA VI (ported build)", "GTA V", "Uncharted 4", "Call of Duty: MW4", "The Last of Us Part I", "The Last of Us Part II Remastered"] },
      ...paragraphs(`And many more.

My biggest gaming achievement? Getting a ported build of GTA VI running on my RTX 3050 Ti with just 4 GB of VRAM.`),
      bold("20+ raw FPS and around 60 FPS with 3× frame generation."),
      ...paragraphs(`On a fucking 3050 Ti. XD

These are figures from my own setup and the ported build I tried, not a controlled benchmark or a claim that the game has official Linux support. Generated frames aren't the same as natively rendered frames, but considering my hardware, I was pretty happy with what I managed to achieve.

Steam's Proton and Wine let many Windows games run on Linux through compatibility layers. Lutris helps manage games from different sources. That's a big reason gaming on Linux is even an option for me now.

Of course, not every game works flawlessly. Certain anti-cheat systems, launchers and compatibility issues can still ruin your day.

You don't need to be a programmer to enjoy Linux. Sometimes, you just want to play GTA and enjoy your evening. And yes, Linux can do that too.`),
    ],
  },
  {
    id: "divorce-with-windows", title: "My Divorce With Windows", blocks: paragraphs(`For years, I was dual-booting, meaning I had both Windows and Linux installed and could choose which one to start. Gaming, Microsoft Office, college requirements and software compatibility were legitimate reasons to keep Windows around.

But over time, that list kept getting shorter.

Gaming? Sorted.

College work? I can manage it on Linux.

Development? I'm more comfortable doing it here anyway.

Microsoft Office?

Fuck it.

After roughly eight years of dual-booting, it's just Arch Linux now.

I'm not saying everyone should uninstall Windows. There are plenty of people whose work genuinely depends on Windows-exclusive applications.

But for my own requirements, I simply don't need it anymore.

And honestly, I'm quite happy with that.`),
  },
  {
    id: "linux-isnt-perfect", title: "Linux Isn't Perfect", blocks: [
      ...paragraphs(`As much as I love Linux, I'm not going to pretend that it's flawless.

There are still a few things that frustrate me:`),
      { kind: "list", items: ["NVIDIA driver compatibility.", "Occasional Wayland-related issues (Wayland is the protocol used by many modern Linux desktops to handle graphics and input).", "The lack of native Linux versions of certain applications.", "Compatibility problems with some proprietary software."] },
      ...paragraphs(`These things can be annoying, especially when you just want to get something done.

But troubleshooting has become considerably easier with AI.

Back when I started, finding solutions meant searching through forums, articles and YouTube videos.

Now, I can give an AI assistant an error message, ask what it means and explore possible solutions. But don't blindly execute its commands. Especially anything involving your disks, bootloader or administrator privileges.

AI can be confidently wrong.

I've already lost enough data without its help. XD`),
    ],
  },
  {
    id: "operating-systems", title: "Windows, macOS and Linux", blocks: [
      ...paragraphs(`I've spent years using Windows and Linux, and I've also used my brother's Mac.

To be very honest, macOS feels premium.

The overall experience is polished, the hardware and software work together beautifully, and from my limited experience, it works flawlessly.

I haven't used macOS as my daily development environment, though, so I'm not going to pretend I know everything about it.

Here's how I personally see these operating systems.`),
      { kind: "comparison" },
      ...paragraphs(`I can see why someone would choose any of these. I like being able to shape my system around what I need, and I appreciate the open-source philosophy behind so much of the Linux ecosystem. People around the world can study, improve and contribute to the software I use every day. That's pretty cool.

And if I'm being completely honest, there's also something cool about using an operating system that most people around me don't.

Not every reason needs to be technical.`),
    ],
  },
  {
    id: "just-start", title: "Just Start.", blocks: [
      ...paragraphs(`If there's one piece of advice I'd give someone who's curious about Linux, it's this:`),
      bold("Just fucking start."),
      ...paragraphs(`When I was in Class 8, I had YouTube videos, internet articles, curiosity and very little understanding of what I was doing.

Today, you have access to AI assistants that can explain unfamiliar concepts, guide you through errors and help you learn at your own pace.

You don't need to understand kernels, filesystems, bootloaders or complex terminal commands before getting started.

You don't even need to uninstall Windows.

Try Linux in a virtual machine (like running another computer inside your existing one) or a live USB that lets you try a distribution without installing it. Experiment with Ubuntu, Mint, Fedora or whatever catches your interest.

Explore things. Ask questions. Read documentation. Make mistakes in a safe environment.

You'll eventually figure out what works for you.

Eight years ago, I installed Kali Linux because I thought ethical hacking looked cool.

Today, I'm pursuing a career in AI engineering, running Arch Linux as my only operating system and still figuring out new things about computers.

I wouldn't say I've mastered Linux. There's a ridiculous amount of stuff I still don't understand.

But that's what makes the journey interesting.

You don't have to know everything to begin. You just need enough curiosity to take the first step.

And if that first step happens to be installing Linux because someone's desktop looked cool in a YouTube video, that's perfectly fine too.

Worked out pretty well for me.`),
      bold("I use Arch, BTW."),
    ],
  },
];

export const comparison = [
  ["Biggest strength", "Freedom and flexibility", "Broad compatibility", "Polish and integration"],
  ["Customization", "Extensive", "Moderate", "More restricted"],
  ["Development", "Excellent", "Excellent, especially with WSL", "Excellent"],
  ["Gaming", "Good, but varies by game", "Broadest compatibility", "More limited selection"],
  ["Proprietary software", "Some major gaps", "Excellent support", "Excellent support"],
  ["Maintenance", "Depends on the distribution", "Generally straightforward", "Generally straightforward"],
  ["Cost", "Most distributions are free", "Licensed", "Included with Mac hardware"],
];
