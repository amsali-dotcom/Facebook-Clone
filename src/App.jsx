/**
 * Clone du Fil d'actualité Facebook - Version personnalisée Ali
 * ENSP Maroua — Club INFOTEL
 * React (Hooks) + Tailwind CSS + lucide-react
 */

import { useState, useCallback } from "react";
import {
  Home, Play, Store, Users, Bell, MessageCircle, ChevronDown,
  Search, ThumbsUp, MessageSquare, Share2, MoreHorizontal,
  Video, Image, Smile, MapPin, Tag, X, Globe, Lock,
  UserCheck, Bookmark, Clock, Flag, ChevronRight,
  Settings, HelpCircle, Moon, LogOut,
} from "lucide-react";

// ─────────────────────────────────────────────
// DONNÉES PERSONNALISÉES
// ─────────────────────────────────────────────

const mockUser = {
  nom: "Ali",
  avatar: "/public/avatar-ali.jpg",
};

const mockPosts = [
  {
    id: 1,
    auteur: "Ali",
    avatar: "/public/avatar-ali.jpg",
    temps: "2 h",
    visibilite: "public",
    contenu: "🏔️ Excursion inoubliable au Mont ZOKOK avec le club INFOTEL de l'ENSP Maroua ! Une montée intense, des paysages à couper le souffle et surtout une équipe au top. Rien de mieux que de partager ces moments avec les meilleurs 💪🔥 #INFOTEL #ENSP #MontZokok #Maroua",
    image: "/public/post-zokok.jpg",
    likes: 87,
    commentaires: 23,
    partages: 9,
    estAime: false,
  },
  {
    id: 2,
    auteur: "Mohamadou Bello",
    avatar: "https://i.pravatar.cc/150?img=11",
    temps: "4 h",
    visibilite: "public",
    contenu: "DevFest Maroua 2025 🚀 Une journée exceptionnelle au Digital Center ! Des conférences inspirantes, des ateliers pratiques et une communauté tech qui grandit de jour en jour. Fier de faire partie de cette aventure. Rendez-vous l'année prochaine ! 🎯 #DevFest #GDGMaroua",
    image: "/public/post-devfest1.jpg",
    likes: 134,
    commentaires: 41,
    partages: 18,
    estAime: true,
  },
  {
    id: 3,
    auteur: "Fadimatou Oumar",
    avatar: "https://i.pravatar.cc/150?img=47",
    temps: "6 h",
    visibilite: "amis",
    contenu: "En plein hackathon au DevFest Maroua 2025 🧑‍💻💻 Notre équipe travaille sur un projet IoT vraiment prometteur. Quand la passion rencontre la technologie, tout devient possible ! Merci à tous les organisateurs 🙏 #Hackathon #IoT #DevFestMaroua",
    image: "/public/post-tech.jpg",
    likes: 96,
    commentaires: 17,
    partages: 7,
    estAime: false,
  },
  {
    id: 4,
    auteur: "Oumarou Amadou",
    avatar: "https://i.pravatar.cc/150?img=68",
    temps: "1 j",
    visibilite: "public",
    contenu: "Le Digital Center de Maroua devient un vrai hub technologique 🌍 Voir autant de jeunes passionnés coder, innover et collaborer ensemble... c'est exactement la vision que nous portons pour l'Afrique de demain. On avance ! 💡 #TechAfrique #Innovation #Maroua",
    image: "/public/post-devfest2.jpg",
    likes: 211,
    commentaires: 54,
    partages: 32,
    estAime: false,
  },
];

const mockStories = [
  {
    id: 1,
    auteur: "Moi",
    avatar: "/public/avatar-ali.jpg",
    storyImg: "/public/story-ali.jpg",
    bg: "from-blue-400 to-blue-600",
    estMoi: true,
  },
  {
    id: 2,
    auteur: "Ahmed",
    avatar: "https://i.pravatar.cc/150?img=12",
    storyImg: "https://picsum.photos/seed/ahmed/200/350",
    bg: "from-orange-400 to-red-500",
    estMoi: false,
  },
  {
    id: 3,
    auteur: "Fadimatou",
    avatar: "https://i.pravatar.cc/150?img=47",
    storyImg: "https://picsum.photos/seed/fadi/200/350",
    bg: "from-pink-400 to-purple-500",
    estMoi: false,
  },
  {
    id: 4,
    auteur: "Dahli",
    avatar: "https://i.pravatar.cc/150?img=25",
    storyImg: "https://picsum.photos/seed/dahli/200/350",
    bg: "from-green-400 to-teal-500",
    estMoi: false,
  },
  {
    id: 5,
    auteur: "Raouda",
    avatar: "https://i.pravatar.cc/150?img=44",
    storyImg: "https://picsum.photos/seed/raouda/200/350",
    bg: "from-yellow-400 to-orange-500",
    estMoi: false,
  },
];

const mockContacts = [
  { id: 1, nom: "Ahmed Moussa", avatar: "https://i.pravatar.cc/150?img=12", enLigne: true },
  { id: 2, nom: "Fadimatou Oumar", avatar: "https://i.pravatar.cc/150?img=47", enLigne: true },
  { id: 3, nom: "Oumarou Amadou", avatar: "https://i.pravatar.cc/150?img=68", enLigne: false },
  { id: 4, nom: "Mohamadou Bello", avatar: "https://i.pravatar.cc/150?img=11", enLigne: true },
  { id: 5, nom: "Raouda Ibrahim", avatar: "https://i.pravatar.cc/150?img=44", enLigne: false },
  { id: 6, nom: "Dahli Maroua", avatar: "https://i.pravatar.cc/150?img=25", enLigne: true },
];

const raccourcis = [
  { icone: UserCheck, label: "Amis" },
  { icone: Users, label: "Groupes" },
  { icone: Clock, label: "Souvenirs" },
  { icone: Bookmark, label: "Enregistrements" },
  { icone: Flag, label: "Pages" },
];

// ─────────────────────────────────────────────
// COMPOSANT AVATAR
// ─────────────────────────────────────────────

function Avatar({ src, taille = 40, enLigne = null }) {
  return (
    <div className="relative flex-shrink-0" style={{ width: taille, height: taille }}>
      <img
        src={src}
        alt="avatar"
        className="rounded-full object-cover w-full h-full border-2 border-white"
        onError={(e) => { e.target.src = "https://i.pravatar.cc/150?img=33"; }}
      />
      {enLigne === true && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────

function Navbar() {
  const [ongletActif, setOngletActif] = useState("accueil");
  const [menuOuvert, setMenuOuvert] = useState(false);

  const onglets = [
    { id: "accueil", icone: Home, label: "Accueil" },
    { id: "watch", icone: Play, label: "Watch" },
    { id: "marketplace", icone: Store, label: "Marché" },
    { id: "groupes", icone: Users, label: "Groupes" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md h-14 flex items-center px-4 justify-between">
      {/* Logo + recherche */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-xl select-none"
          style={{ background: "#1877F2", fontFamily: "Georgia, serif" }}
        >
          f
        </div>
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1.5 gap-2 w-48 lg:w-64">
          <Search size={16} className="text-gray-500 flex-shrink-0" />
          <input
            type="text"
            placeholder="Rechercher sur Facebook"
            className="bg-transparent text-sm outline-none w-full text-gray-700 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Navigation centrale */}
      <div className="flex items-center gap-1">
        {onglets.map(({ id, icone: Icone, label }) => (
          <button
            key={id}
            onClick={() => setOngletActif(id)}
            title={label}
            className={`relative px-5 py-3 rounded-lg transition-colors ${
              ongletActif === id ? "text-blue-600" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Icone size={22} strokeWidth={ongletActif === id ? 2.5 : 1.8} />
            {ongletActif === id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: "#1877F2" }} />
            )}
          </button>
        ))}
      </div>

      {/* Menu utilisateur */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 rounded-full px-2 py-1.5 text-sm font-semibold text-gray-800 transition-colors">
          <Avatar src={mockUser.avatar} taille={28} />
          <span className="hidden lg:block">Ali</span>
        </button>
        <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors relative">
          <MessageCircle size={20} className="text-gray-800" />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">3</span>
        </button>
        <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors relative">
          <Bell size={20} className="text-gray-800" />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">5</span>
        </button>
        <div className="relative">
          <button
            onClick={() => setMenuOuvert(!menuOuvert)}
            className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
          >
            <ChevronDown size={20} className="text-gray-800" />
          </button>
          {menuOuvert && (
            <div className="absolute right-0 top-12 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 p-2 z-50">
              <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-xl cursor-pointer mb-1">
                <Avatar src={mockUser.avatar} taille={40} />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Ali</p>
                  <p className="text-xs text-gray-500">Voir votre profil</p>
                </div>
              </div>
              <hr className="my-2" />
              {[
                { icone: Settings, label: "Paramètres et confidentialité" },
                { icone: HelpCircle, label: "Aide et assistance" },
                { icone: Moon, label: "Mode sombre" },
                { icone: LogOut, label: "Se déconnecter" },
              ].map(({ icone: Ic, label }) => (
                <button key={label} className="w-full flex items-center gap-3 p-2 hover:bg-gray-100 rounded-xl text-sm text-gray-700 font-medium">
                  <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
                    <Ic size={16} />
                  </div>
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────
// SIDEBAR GAUCHE
// ─────────────────────────────────────────────

function SidebarLeft() {
  const [voirPlus, setVoirPlus] = useState(false);

  return (
    <aside className="hidden lg:flex flex-col gap-1 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-2 pb-4 pr-0">
      <button className="flex items-center gap-3 px-2 py-2 hover:bg-gray-200 rounded-xl transition-colors">
        <Avatar src={mockUser.avatar} taille={36} />
        <span className="font-semibold text-gray-900 text-sm">Ali</span>
      </button>
      {raccourcis.slice(0, voirPlus ? raccourcis.length : 3).map(({ icone: Icone, label }) => (
        <button key={label} className="flex items-center gap-3 px-2 py-2 hover:bg-gray-200 rounded-xl transition-colors w-full text-left">
          <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
            <Icone size={18} />
          </div>
          <span className="font-medium text-gray-800 text-sm">{label}</span>
        </button>
      ))}
      <button
        onClick={() => setVoirPlus(!voirPlus)}
        className="flex items-center gap-3 px-2 py-2 hover:bg-gray-200 rounded-xl transition-colors w-full text-left"
      >
        <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
          <ChevronDown size={18} className={`text-gray-600 transition-transform ${voirPlus ? "rotate-180" : ""}`} />
        </div>
        <span className="font-medium text-gray-800 text-sm">{voirPlus ? "Voir moins" : "Voir plus"}</span>
      </button>
      <hr className="border-gray-300 my-1" />
      <p className="px-2 text-xs text-gray-400 mt-1 leading-relaxed">
        Confidentialité · Conditions · Publicité · Meta © 2025
      </p>
    </aside>
  );
}

// ─────────────────────────────────────────────
// STORIES
// ─────────────────────────────────────────────

function Stories() {
  return (
    <section className="flex gap-2 overflow-x-auto pb-1">
      {mockStories.map((story) => (
        <div
          key={story.id}
          className={`relative flex-shrink-0 w-24 h-40 rounded-xl overflow-hidden cursor-pointer bg-gradient-to-b ${story.bg} shadow hover:scale-105 transition-transform`}
        >
          {/* Image de fond de la story */}
          <img
            src={story.storyImg}
            alt={story.auteur}
            className="absolute inset-0 w-full h-full object-cover opacity-70"
            onError={(e) => { e.target.src = `https://picsum.photos/seed/${story.id}/200/350`; }}
          />
          {/* Avatar en haut */}
          <div className="absolute top-2 left-2">
            {story.estMoi ? (
              <div className="w-10 h-10 rounded-full border-4 border-blue-500 overflow-hidden">
                <img src={story.avatar} alt="Moi" className="w-full h-full object-cover" onError={(e) => { e.target.src = "https://i.pravatar.cc/150?img=33"; }} />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full border-4 overflow-hidden" style={{ borderColor: "#1877F2" }}>
                <img src={story.avatar} alt="" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
          {/* Nom en bas */}
          <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
            <p className="text-white text-xs font-semibold">{story.auteur}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

// ─────────────────────────────────────────────
// CRÉER UN POST
// ─────────────────────────────────────────────

function CreatePost({ onPublier }) {
  const [texte, setTexte] = useState("");
  const [modalOuverte, setModalOuverte] = useState(false);

  function handlePublier() {
    if (!texte.trim()) return;
    console.log("Nouveau post publié par Ali :", texte);
    onPublier(texte);
    setTexte("");
    setModalOuverte(false);
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow p-3">
        <div className="flex items-center gap-2 mb-3">
          <Avatar src={mockUser.avatar} taille={40} />
          <button
            onClick={() => setModalOuverte(true)}
            className="flex-1 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2.5 text-left text-gray-500 text-sm transition-colors"
          >
            Quoi de neuf, Ali ?
          </button>
        </div>
        <hr className="border-gray-200 mb-2" />
        <div className="flex justify-around">
          <button className="flex items-center gap-2 px-4 py-1.5 hover:bg-gray-100 rounded-lg text-sm font-semibold text-gray-600">
            <Video size={20} className="text-red-500" /> Vidéo en direct
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 hover:bg-gray-100 rounded-lg text-sm font-semibold text-gray-600">
            <Image size={20} className="text-green-500" /> Photo/Vidéo
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 hover:bg-gray-100 rounded-lg text-sm font-semibold text-gray-600">
            <Smile size={20} className="text-yellow-500" /> Humeur
          </button>
        </div>
      </div>

      {/* Modal */}
      {modalOuverte && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <div className="w-8" />
              <h2 className="font-bold text-gray-900">Créer une publication</h2>
              <button onClick={() => setModalOuverte(false)} className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                <X size={16} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar src={mockUser.avatar} taille={40} />
                <div>
                  <p className="font-semibold text-sm text-gray-900">Ali</p>
                  <button className="flex items-center gap-1 bg-gray-100 rounded-md px-2 py-0.5 text-xs font-semibold text-gray-700">
                    <Globe size={12} /> Public <ChevronDown size={10} />
                  </button>
                </div>
              </div>
              <textarea
                autoFocus
                value={texte}
                onChange={(e) => {
                  setTexte(e.target.value);
                  console.log("Saisie :", e.target.value);
                }}
                placeholder="Quoi de neuf, Ali ?"
                rows={4}
                className="w-full resize-none outline-none text-gray-900 text-lg placeholder-gray-400 mb-3"
              />
              <div className="flex gap-3 text-gray-500 mb-4">
                <button><Image size={22} className="hover:text-green-500 cursor-pointer" /></button>
                <button><Tag size={22} className="hover:text-blue-500 cursor-pointer" /></button>
                <button><Smile size={22} className="hover:text-yellow-500 cursor-pointer" /></button>
                <button><MapPin size={22} className="hover:text-red-500 cursor-pointer" /></button>
              </div>
              <button
                onClick={handlePublier}
                disabled={!texte.trim()}
                className="w-full py-2 rounded-lg font-bold text-sm text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: texte.trim() ? "#1877F2" : "#a8c8f8" }}
              >
                Publier
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─────────────────────────────────────────────
// POST
// ─────────────────────────────────────────────

function Post({ post }) {
  const [estAime, setEstAime] = useState(post.estAime);
  const [nbLikes, setNbLikes] = useState(post.likes);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [animLike, setAnimLike] = useState(false);

  const toggleLike = useCallback(() => {
    setAnimLike(true);
    setTimeout(() => setAnimLike(false), 300);
    setNbLikes((n) => estAime ? n - 1 : n + 1);
    setEstAime((prev) => !prev);
  }, [estAime]);

  const IconeVisi = post.visibilite === "public" ? Globe : post.visibilite === "amis" ? Users : Lock;

  return (
    <article className="bg-white rounded-xl shadow">
      {/* En-tête */}
      <div className="flex items-start justify-between px-4 pt-4 pb-2">
        <div className="flex items-start gap-2">
          <Avatar src={post.avatar} taille={42} />
          <div>
            <p className="font-semibold text-gray-900 text-sm hover:underline cursor-pointer">{post.auteur}</p>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span>{post.temps}</span>
              <span>·</span>
              <IconeVisi size={12} />
            </div>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setMenuOuvert(!menuOuvert)}
            className="w-8 h-8 hover:bg-gray-100 rounded-full flex items-center justify-center"
          >
            <MoreHorizontal size={20} className="text-gray-600" />
          </button>
          {menuOuvert && (
            <div className="absolute right-0 top-10 w-56 bg-white rounded-xl shadow-xl border border-gray-200 p-1 z-10">
              {["Enregistrer", "Masquer", "Signaler"].map((a) => (
                <button key={a} className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-lg text-gray-700">{a}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contenu */}
      <p className="px-4 pb-2 text-gray-900 text-sm leading-relaxed">{post.contenu}</p>

      {/* Image */}
      {post.image && (
        <img
          src={post.image}
          alt="Publication"
          className="w-full object-cover max-h-96"
          loading="lazy"
          onError={(e) => { e.target.style.display = "none"; }}
        />
      )}

      {/* Compteurs */}
      <div className="px-4 py-2 flex items-center justify-between text-sm text-gray-500 border-b border-gray-100">
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1">
            <span className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">👍</span>
            <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs">❤️</span>
          </div>
          <span className="ml-1 hover:underline cursor-pointer">{nbLikes}</span>
        </div>
        <div className="flex gap-3">
          <span className="hover:underline cursor-pointer">{post.commentaires} commentaires</span>
          <span className="hover:underline cursor-pointer">{post.partages} partages</span>
        </div>
      </div>

      {/* Boutons d'action */}
      <div className="px-2 py-1 flex justify-around">
        <button
          onClick={toggleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-100 font-semibold text-sm transition-all ${
            estAime ? "text-blue-600" : "text-gray-600"
          } ${animLike ? "scale-95" : "scale-100"}`}
        >
          <ThumbsUp size={18} fill={estAime ? "currentColor" : "none"} className={`transition-transform ${animLike ? "scale-125" : ""}`} />
          J'aime
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-100 text-gray-600 font-semibold text-sm">
          <MessageSquare size={18} /> Commenter
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-100 text-gray-600 font-semibold text-sm">
          <Share2 size={18} /> Partager
        </button>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────
// SIDEBAR DROITE
// ─────────────────────────────────────────────

function SidebarRight() {
  return (
    <aside className="hidden xl:flex flex-col gap-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-2 pl-0">
      {/* Sponsorisé */}
      <div>
        <h3 className="text-gray-600 font-semibold text-sm mb-2 px-1">Sponsorisé</h3>
        <div className="flex flex-col gap-3">
          {[
            { titre: "ENSP Maroua — Inscriptions 2025", desc: "Rejoignez l'excellence technologique", img: "https://picsum.photos/seed/ensp/80/80" },
            { titre: "Club INFOTEL", desc: "Innovations & projets tech à Maroua", img: "https://picsum.photos/seed/infotel/80/80" },
          ].map((pub) => (
            <div key={pub.titre} className="flex items-start gap-2 cursor-pointer group">
              <img src={pub.img} alt={pub.titre} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-900 font-medium group-hover:underline">{pub.titre}</p>
                <p className="text-xs text-gray-500">{pub.desc}</p>
                <p className="text-xs text-gray-400 mt-0.5">Sponsorisé</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-gray-300" />

      {/* Contacts */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-gray-600 font-semibold text-sm">Contacts</h3>
          <div className="flex gap-1">
            <button className="w-7 h-7 hover:bg-gray-200 rounded-full flex items-center justify-center">
              <Search size={14} className="text-gray-600" />
            </button>
            <button className="w-7 h-7 hover:bg-gray-200 rounded-full flex items-center justify-center">
              <MoreHorizontal size={14} className="text-gray-600" />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-0.5">
          {mockContacts.map((contact) => (
            <button
              key={contact.id}
              className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-100 rounded-lg transition-colors w-full text-left"
            >
              <Avatar src={contact.avatar} taille={34} enLigne={contact.enLigne} />
              <span className="text-sm font-medium text-gray-800">{contact.nom}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────
// APP PRINCIPALE
// ─────────────────────────────────────────────

export default function App() {
  const [posts, setPosts] = useState(mockPosts);

  function ajouterPost(texte) {
    const nouveauPost = {
      id: Date.now(),
      auteur: "Ali",
      avatar: "/images/avatar-ali.jpg",
      temps: "À l'instant",
      visibilite: "amis",
      contenu: texte,
      image: null,
      likes: 0,
      commentaires: 0,
      partages: 0,
      estAime: false,
    };
    setPosts((prev) => [nouveauPost, ...prev]);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="pt-14 max-w-screen-xl mx-auto px-2 grid grid-cols-1 lg:grid-cols-[280px_1fr] xl:grid-cols-[280px_1fr_280px] gap-4">
        <SidebarLeft />
        <main className="py-4 flex flex-col gap-3 min-w-0">
          {/* Stories */}
          <div className="bg-white rounded-xl shadow p-3">
            <Stories />
          </div>
          {/* Créer un post */}
          <CreatePost onPublier={ajouterPost} />
          {/* Fil de posts */}
          <div className="flex flex-col gap-3">
            {posts.map((post) => (
              <Post key={post.id} post={post} />
            ))}
          </div>
        </main>
        <SidebarRight />
      </div>
    </div>
  );
}
