// lucide-react no longer ships brand/social icons, so these are small
// hand-rolled inline SVGs kept minimal and dependency-free.
const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor" };

export const FacebookIcon = (props) => (
  <svg {...common} {...props}>
    <path d="M13.5 9H15V6.5h-1.75C11.3 6.5 10 7.8 10 9.75V11H8.5v2.5H10V21h2.5v-7.5H14l.5-2.5h-2v-1c0-.55.2-1 1-1Z" />
  </svg>
);

export const InstagramIcon = (props) => (
  <svg {...common} {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17.1" cy="6.9" r="1.1" />
  </svg>
);

export const TwitterIcon = (props) => (
  <svg {...common} {...props}>
    <path d="M20 6.4c-.6.3-1.3.5-2 .6a3.4 3.4 0 0 0 1.5-1.9 6.8 6.8 0 0 1-2.2.85A3.4 3.4 0 0 0 11.6 9a9.7 9.7 0 0 1-7-3.6 3.4 3.4 0 0 0 1.05 4.55c-.55-.02-1.07-.17-1.52-.42v.04a3.4 3.4 0 0 0 2.73 3.33 3.4 3.4 0 0 1-1.53.06 3.4 3.4 0 0 0 3.17 2.37A6.8 6.8 0 0 1 4 16.9a9.6 9.6 0 0 0 5.2 1.52c6.25 0 9.66-5.18 9.66-9.66v-.44A6.9 6.9 0 0 0 20 6.4Z" />
  </svg>
);

export const YoutubeIcon = (props) => (
  <svg {...common} {...props}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M10.5 9.5l5 2.5-5 2.5v-5Z" />
  </svg>
);

export const WhatsAppIcon = (props) => (
  <svg {...common} {...props}>
    <path d="M12 2.5a9.3 9.3 0 0 0-8 14.1L2.5 21.5l5.05-1.45A9.3 9.3 0 1 0 12 2.5Zm0 1.7a7.6 7.6 0 1 1-4.05 14.05l-.3-.18-3 .86.86-2.93-.2-.3A7.6 7.6 0 0 1 12 4.2Zm-3.1 3.9c-.2 0-.45.03-.65.33-.2.3-.78.9-.78 2.15 0 1.25.8 2.45 1 2.65.1.1 1.6 2.6 4 3.55 2 .78 2.4.6 2.85.55.45-.05 1.4-.55 1.6-1.1.2-.55.2-1 .15-1.1-.05-.1-.2-.15-.4-.25-.2-.1-1.4-.7-1.6-.78-.2-.08-.35-.1-.5.1-.15.2-.6.78-.73.93-.13.15-.27.17-.5.06-.2-.1-.95-.35-1.8-1.1-.67-.6-1.1-1.35-1.25-1.57-.13-.23-.02-.35.1-.46.1-.1.2-.25.3-.38.1-.13.14-.22.2-.37.07-.15.04-.28-.02-.4-.06-.1-.5-1.3-.7-1.78-.18-.44-.37-.4-.5-.4h-.37Z" />
  </svg>
);

export const LinkedinIcon = (props) => (
  <svg {...common} {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="7.5" cy="8" r="1.1" />
    <path d="M6.6 10.8h1.8V17H6.6v-6.2Zm3.6 0h1.7v.9c.5-.7 1.2-1.1 2.1-1.1 1.6 0 2.5 1.1 2.5 2.9V17h-1.8v-3.2c0-.9-.4-1.4-1.1-1.4-.7 0-1.4.5-1.4 1.5V17h-1.8v-6.2Z" />
  </svg>
);
