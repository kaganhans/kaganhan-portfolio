// src/data/data.js
import hero from '../assets/hero.png'
import p1 from '../assets/p1.png'
import p2 from '../assets/p2.png'
import p3 from '../assets/p3.png'
import github from '../assets/github.png'
import linkedin from '../assets/linkedin.png'

export const assets = { hero, p1, p2, p3, github, linkedin }

export const content = {
  en: {
    nav: { skills: 'Skills', projects: 'Projects', hire: 'Hire me', dark: 'Dark Mode', light: 'Light Mode', toTR: "TÜRKÇE'YE GEÇ" },
    hero: {
      badge: 'Kağanhan',
      title1: 'Creative thinker',
      title2: 'Minimalism lover',
      desc: "Hi, I'm Kağanhan. I'm a full-stack developer. If you are looking for a Developer who to craft solid and scalable frontend products with great user experiences. Let's shake hands with me.",
      ctas: { hire: 'Hire me', github: 'Github', linkedin: 'Linkedin' },
    },
    skills: {
      title: 'Skills',
      items: [
        { title: 'Java Script', desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
        { title: 'React.Js', desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
        { title: 'Node.Js', desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
      ],
    },
    profile: {
      title: 'Profile',
      leftTitle: 'Profile',
      rightTitle: 'About Me',
      facts: [
        { k: 'Doğum tarihi', v: '21.10.1999' },
        { k: 'İkamet Şehri', v: 'Kayseri' },
        { k: 'Eğitim Durumu', v: 'Ömer Halisdemir Üni. , UTL'},
        { k: '', v: 'Lisans, 2023' },
        { k: 'Tercih Ettiği Rol', v: 'Frontend, UI' },
      ],
      about: [
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia.',
        'Minima accusamus ratione soluta aperiam sit voluptate? Dicta quod deserunt quam temporibus cumque magnam!',
      ],
    },
    projects: {
      title: 'Projects',
      list: [
        { title: 'Workintech', img: 'p1', desc: 'A simple, customizable, minimal setup cookie plugin that allows your users to select which cookies to accept or decline. This created with vanilla JS, SCSS. And Pascal Brander and is available as a NPM package and the git repository and makes any type of customization to code and themes possible.', tags: ['react', 'redux', 'axios'], links: { github: '#', site: '#' } },
        { title: 'Random Jokes', img: 'p2', desc: 'A simple, customizable, minimal setup cookie plugin that allows your users to select which cookies to accept or decline. This created with vanilla JS, SCSS. And Pascal Brander and is available as a NPM package and the git repository and makes any type of customization to code and themes possible.', tags: ['react', 'redux', 'axios'], links: { github: '#', site: '#' } },
        { title: 'Journey', img: 'p3', desc: 'A simple, customizable, minimal setup cookie plugin that allows your users to select which cookies to accept or decline. This created with vanilla JS, SCSS. And Pascal Brander and is available as a NPM package and the git repository and makes any type of customization to code and themes possible.', tags: ['react', 'redux', 'axios'], links: { github: '#', site: '#' } },
      ],
    },
    footer: {
      lead: "Let's work together on your next product.",
      email: 'kagansoyalic1@gmail.com',
      right: { blog: 'Personal Blog', github: 'Github', linkedin: 'Linkedin' },
    },
  },

  tr: {
    nav: { skills: 'Yetenekler', projects: 'Projeler', hire: 'Beni işe al', dark: 'Koyu Mod', light: 'Açık Mod', toTR: 'SWITCH TO EN' },
    hero: {
      badge: 'Kağanhan',
      title1: 'Yaratıcı düşünen',
      title2: 'Minimalizm aşığı',
      desc: "Merhaba, ben Kağanhan. Full-stack geliştiriciyim. Sağlam ve ölçeklenebilir frontend ürünleri üretip harika kullanıcı deneyimleri tasarlıyorum. Tanışalım mı?",
      ctas: { hire: 'Beni işe al', github: 'Github', linkedin: 'Linkedin' },
    },
    skills: {
      title: 'Yetenekler',
      items: [
        { title: 'Java Script', desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
        { title: 'React.Js', desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
        { title: 'Node.Js', desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
      ],
    },
    profile: {
      title: 'Profil',
      leftTitle: 'Profil',
      rightTitle: 'Hakkımda',
      facts: [
        { k: 'Doğum tarihi', v: '21.10.1999' },
        { k: 'İkamet Şehri', v: 'Kayseri' },
        { k: 'Eğitim Durumu', v: 'Ömer Halisdemir Üni. , UTL' },
        { k: '', v: 'Lisans, 2023' },
        { k: 'Tercih Ettiği Rol', v: 'Frontend, UI' },
      ],
      about: [
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia.',
        'Minima accusamus ratione soluta aperiam sit voluptate? Dicta quod deserunt quam temporibus cumque magnam!',
      ],
    },
    projects: {
      title: 'Projeler',
      list: [
        { title: 'Workintech', img: 'p1', desc: 'A simple, customizable, minimal setup cookie plugin that allows your users to select…', tags: ['react', 'redux', 'axios'], links: { github: '#', site: '#' } },
        { title: 'Random Jokes', img: 'p2', desc: 'A simple, customizable, minimal setup cookie plugin that allows your users to select…', tags: ['react', 'redux', 'axios'], links: { github: '#', site: '#' } },
        { title: 'Journey', img: 'p3', desc: 'A simple, customizable, minimal setup cookie plugin that allows your users to select…', tags: ['react', 'redux', 'axios'], links: { github: '#', site: '#' } },
      ],
    },
    footer: {
      lead: 'Bir sonraki ürününüzde birlikte çalışalım.',
      email: 'kagansoyalic1@gmail.com',
      right: { blog: 'Kişisel Blog', github: 'Github', linkedin: 'Linkedin' },
    },
  },
}
