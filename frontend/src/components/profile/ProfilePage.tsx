"use client";

import { useEffect, useState } from "react";

type FeedbackItem = {
  id: string;
  name: string;
  role: string;
  time: string;
  rating: number;
  avatar: string;
  text: string;
};

const INITIAL_TEACH_SKILLS = ["React", "TypeScript", "UI/UX Design", "Figma"];
const INITIAL_LEARN_SKILLS = ["Python", "Machine Learning"];

const FEEDBACKS: FeedbackItem[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Student",
    time: "2 days ago",
    rating: 5,
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDLyiWtEmu1jv40sKL9f6Dvyzpdxqncd8kSQrGsgENmbA1RWF4gS9SccwbrYPwBWe_MSj05qIOoL-q3k5VXZP8Jh2tXXGwzKEH-25nzFDq6i3E9G-NuekcDCLoXEu0yHXE5dOam1OOMPt079I_eMHsXr5f8UQb62ukSUaal2E5ApCcOLFSJgsfQ496ubDYbkQMldPRM1u_U-XV9ym-CqLS5g7Vih3tuD5ms2NO-6krQ_KvfhsIexc3dTgws7Wp1R7Y1-kxXaXLTo0U",
    text: "Alex is an incredible mentor! He explained complex React concepts in such a simple way. Highly recommended for anyone wanting to level up their frontend skills.",
  },
  {
    id: "2",
    name: "David Miller",
    role: "Mentor",
    time: "1 week ago",
    rating: 4,
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDoBncbILPYg9UV4imZJAYB_ZMnEbYALG04xGY0S0X69UaBLsqiXTIDvGOtZsXJd2X2Rk-D-Efc7ophfL-GQbXnfkhVRH7XTwUJiUi0cFpU4HG7P4_nE0eU2ygqO7C505lYWU7l-x7Pjv26CevY3pUsMVFk84DoY7qQgvy_Jc2gPVkX9GIZk72hjkr6nm8hI17v8crjwCVizLttyfTufV2ydomr6l0lb0EUekY8GCdKtq9OpQupV-LnqxsVH2qFYFS2HFb8iOkTyrU",
    text: "Great exchange session. Alex has deep knowledge in Design Systems and was very helpful during our feedback session on my latest project.",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex text-yellow-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="material-symbols-outlined text-lg">
          {i < rating ? "star" : "star_outline"}
        </span>
      ))}
    </div>
  );
}

function SkillChip({
  label,
  tone = "neutral",
  onRemove,
}: {
  label: string;
  tone?: "primary" | "neutral";
  onRemove?: () => void;
}) {
  const cls =
    tone === "primary"
      ? "bg-primary/10 text-primary border border-primary/20"
      : "bg-surface-dark text-slate-300 border border-border-dark";

  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold ${cls}`}
    >
      {label}
      <button
        onClick={onRemove}
        className="material-symbols-outlined text-base hover:opacity-80"
      >
        close
      </button>
    </span>
  );
}

function BaseModal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background-dark/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-border-dark bg-card-dark shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-dark sticky top-0 bg-card-dark z-10">
          <h3 className="text-xl font-extrabold">{title}</h3>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:bg-surface-dark"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function Toast({
  show,
  text,
}: {
  show: boolean;
  text: string;
}) {
  return (
    <div
      className={[
        "fixed right-6 bottom-6 z-[60] transition-all duration-300",
        show
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0 pointer-events-none",
      ].join(" ")}
    >
      <div className="bg-card-dark border border-border-dark rounded-2xl px-5 py-4 shadow-2xl flex items-center gap-3">
        <span className="material-symbols-outlined text-emerald-500">
          check_circle
        </span>
        <span className="text-sm font-bold text-white">{text}</span>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [fullName, setFullName] = useState("Alex Rivera");
  const [headline, setHeadline] = useState(
    "Senior Product Designer | React Mentor"
  );
  const [languages, setLanguages] = useState(["EN", "RU"]);
  const [avatarUrl, setAvatarUrl] = useState(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCkFobPaZrWvU30GztM6--c1Y4SKnm05L7qtfoui-RR3QUIwY7Nwxu-frKB-STTT4fy6XEiSpFg86oYNc2DtP0mr7rCH8NZSmzMLcEo12orEd4vNg6aGefeLhiUn4MNYZDwZPOmh_e_gcGFqmUq0IqiCRxL9OeRq3J7B5EPQhYnQexOauOFinEvhjEBXKWWvRYB3b4M-_vNOoy1Y-ejbCq9tktaapjyvUvG_tM8LtgRDZ9A0sXJ-WxvhHWWkyYgdion--_l-Ry0AHE"
  );

  const [about, setAbout] = useState(
    "Senior Product Designer with 8+ years of experience. I love teaching React and UI/UX principles to help others build better products. Currently exploring AI-driven design workflows and looking to master Python for automation."
  );

  const [publicProfile, setPublicProfile] = useState(true);
  const [onlineStatus, setOnlineStatus] = useState(true);
  const [preferredLanguage, setPreferredLanguage] = useState("English");

  const [teachSkills, setTeachSkills] = useState(INITIAL_TEACH_SKILLS);
  const [learnSkills, setLearnSkills] = useState(INITIAL_LEARN_SKILLS);

  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [skillMode, setSkillMode] = useState<"teach" | "learn">("teach");
  const [newSkill, setNewSkill] = useState("");

  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editFullName, setEditFullName] = useState(fullName);
  const [editHeadline, setEditHeadline] = useState(headline);
  const [editLanguages, setEditLanguages] = useState(languages.join(", "));
  const [editAvatarUrl, setEditAvatarUrl] = useState(avatarUrl);
  const [editBio, setEditBio] = useState(about);

  const [toastText, setToastText] = useState("");
  const [showToast, setShowToast] = useState(false);

  function fireToast(text: string) {
    setToastText(text);
    setShowToast(true);
  }

  useEffect(() => {
    if (!showToast) return;
    const t = setTimeout(() => setShowToast(false), 2200);
    return () => clearTimeout(t);
  }, [showToast]);

  function saveAbout() {
    fireToast("Profile summary saved");
  }

  function savePreferences() {
    fireToast("Preferences updated");
  }

  function openSkillModal(mode: "teach" | "learn") {
    setSkillMode(mode);
    setNewSkill("");
    setSkillModalOpen(true);
  }

  function addSkill() {
    const value = newSkill.trim();
    if (!value) return;

    if (skillMode === "teach") {
      if (!teachSkills.includes(value)) {
        setTeachSkills((prev) => [...prev, value]);
      }
    } else {
      if (!learnSkills.includes(value)) {
        setLearnSkills((prev) => [...prev, value]);
      }
    }

    setSkillModalOpen(false);
    setNewSkill("");
    fireToast("Skill added");
  }

  function removeTeachSkill(skill: string) {
    setTeachSkills((prev) => prev.filter((s) => s !== skill));
    fireToast("Teaching skill removed");
  }

  function removeLearnSkill(skill: string) {
    setLearnSkills((prev) => prev.filter((s) => s !== skill));
    fireToast("Learning skill removed");
  }

  function resetPreferences() {
    setPublicProfile(true);
    setOnlineStatus(true);
    setPreferredLanguage("English");
    fireToast("Preferences reset");
  }

  function openEditProfileModal() {
    setEditFullName(fullName);
    setEditHeadline(headline);
    setEditLanguages(languages.join(", "));
    setEditAvatarUrl(avatarUrl);
    setEditBio(about);
    setEditProfileOpen(true);
  }

  function saveProfileDetails() {
    const parsedLanguages = editLanguages
      .split(",")
      .map((item) => item.trim().toUpperCase())
      .filter(Boolean);

    setFullName(editFullName.trim() || "Unnamed User");
    setHeadline(editHeadline.trim() || "No headline");
    setLanguages(parsedLanguages.length ? parsedLanguages : ["EN"]);
    setAvatarUrl(editAvatarUrl.trim() || avatarUrl);
    setAbout(editBio.trim() || about);

    setEditProfileOpen(false);
    fireToast("Profile details updated");
  }

  return (
    <>
      <div className="p-10 max-w-[1240px] mx-auto space-y-8">
        <section className="bg-card-dark rounded-2xl p-8 border border-border-dark shadow-[0_0_20px_rgba(43,108,238,0.05)] flex flex-col xl:flex-row gap-10">
          <div className="flex flex-col md:flex-row gap-8 flex-1">
            <div className="relative shrink-0">
              <img
                src={avatarUrl}
                alt={fullName}
                className="w-40 h-40 rounded-2xl object-cover ring-4 ring-primary/20"
              />
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-card-dark" />
            </div>

            <div className="flex flex-col justify-center gap-4">
              <div>
                <h2 className="text-3xl font-extrabold">{fullName}</h2>
                <p className="text-slate-400 text-lg mt-1 font-medium">
                  {headline}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="bg-surface-dark px-3 py-1 rounded-lg text-xs font-bold border border-border-dark flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-sm">
                      language
                    </span>
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 shrink-0 xl:w-80">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-dark p-4 rounded-xl border border-border-dark text-center">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">
                  Teaching
                </p>
                <p className="text-xl font-black">48h</p>
              </div>
              <div className="bg-surface-dark p-4 rounded-xl border border-border-dark text-center">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">
                  Learning
                </p>
                <p className="text-xl font-black">12h</p>
              </div>
              <div className="bg-surface-dark p-4 rounded-xl border border-border-dark text-center">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">
                  Rating
                </p>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-xl font-black">4.9</span>
                  <span className="material-symbols-outlined text-yellow-500 text-lg">
                    star
                  </span>
                </div>
              </div>
              <div className="bg-surface-dark p-4 rounded-xl border border-border-dark text-center">
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">
                  Sessions
                </p>
                <p className="text-xl font-black">120</p>
              </div>
            </div>

            <button
              onClick={openEditProfileModal}
              className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-xl">edit</span>
              Edit Profile
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-card-dark rounded-2xl p-6 border border-border-dark">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    person_search
                  </span>
                  About
                </h3>
              </div>

              <div className="relative group">
                <textarea
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  maxLength={500}
                  className="w-full bg-surface-dark border-border-dark focus:border-primary focus:ring-0 rounded-xl p-4 text-slate-300 min-h-[140px] resize-none leading-relaxed transition-colors"
                  placeholder="Tell us about yourself..."
                />
                <div className="flex items-center justify-between mt-4">
                  <p className="text-xs text-slate-500 font-medium">
                    {about.length} / 500 characters
                  </p>
                  <button
                    onClick={saveAbout}
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-6 rounded-lg text-sm transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card-dark rounded-2xl p-6 border border-border-dark">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold">Skills I Teach</h3>
                  <button
                    onClick={() => openSkillModal("teach")}
                    className="text-primary hover:text-primary/80"
                  >
                    <span className="material-symbols-outlined">add_circle</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {teachSkills.map((skill) => (
                    <SkillChip
                      key={skill}
                      label={skill}
                      tone="primary"
                      onRemove={() => removeTeachSkill(skill)}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-card-dark rounded-2xl p-6 border border-border-dark">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold">Skills I Want to Learn</h3>
                  <button
                    onClick={() => openSkillModal("learn")}
                    className="text-primary hover:text-primary/80"
                  >
                    <span className="material-symbols-outlined">add_circle</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {learnSkills.map((skill) => (
                    <SkillChip
                      key={skill}
                      label={skill}
                      tone="neutral"
                      onRemove={() => removeLearnSkill(skill)}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-card-dark rounded-2xl p-6 border border-border-dark">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-yellow-500">
                    stars
                  </span>
                  Recent Feedback
                </h3>

                <div className="flex items-center gap-2 bg-surface-dark px-4 py-2 rounded-xl border border-border-dark">
                  <span className="text-xl font-black">4.9</span>
                  <div className="flex text-yellow-500">
                    <span className="material-symbols-outlined text-sm">star</span>
                    <span className="material-symbols-outlined text-sm">star</span>
                    <span className="material-symbols-outlined text-sm">star</span>
                    <span className="material-symbols-outlined text-sm">star</span>
                    <span className="material-symbols-outlined text-sm">star_half</span>
                  </div>
                  <span className="text-slate-400 text-xs font-medium ml-1">
                    Summary
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {FEEDBACKS.map((item) => (
                  <div
                    key={item.id}
                    className="bg-surface-dark/40 p-5 rounded-xl border border-border-dark/50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-[10px] text-slate-500 uppercase font-bold">
                            {item.role} • {item.time}
                          </p>
                        </div>
                      </div>

                      <Stars rating={item.rating} />
                    </div>

                    <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 py-3 text-sm font-bold text-slate-400 hover:text-white transition-colors border-t border-border-dark pt-6">
                Show all 120 reviews
              </button>
            </section>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <section className="bg-card-dark rounded-2xl p-6 border border-border-dark sticky top-24">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">tune</span>
                Account Preferences
              </h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">Public Profile</p>
                    <p className="text-xs text-slate-500">
                      Visible to everyone in marketplace
                    </p>
                  </div>

                  <button
                    onClick={() => setPublicProfile((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      publicProfile ? "bg-primary" : "bg-surface-dark"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                        publicProfile ? "translate-x-5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">Online Status</p>
                    <p className="text-xs text-slate-500">
                      Show when you&apos;re available
                    </p>
                  </div>

                  <button
                    onClick={() => setOnlineStatus((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      onlineStatus ? "bg-primary" : "bg-surface-dark"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                        onlineStatus ? "translate-x-5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="h-[1px] bg-border-dark" />

                <div>
                  <label className="text-sm font-bold block mb-3">
                    Preferred Language
                  </label>
                  <div className="relative">
                    <select
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value)}
                      className="w-full bg-surface-dark border-border-dark text-slate-300 rounded-xl py-3 px-4 appearance-none focus:border-primary focus:ring-0 text-sm font-medium"
                    >
                      <option>English</option>
                      <option>Russian</option>
                      <option>Uzbek</option>
                      <option>Spanish</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                      expand_more
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={resetPreferences}
                    className="w-full bg-surface-dark hover:bg-border-dark border border-border-dark font-bold py-3 rounded-xl transition-colors mb-3"
                  >
                    Reset to Default
                  </button>
                  <button
                    onClick={savePreferences}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-primary/20"
                  >
                    Save Changes
                  </button>
                </div>

                <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 flex gap-3">
                  <span className="material-symbols-outlined text-primary">info</span>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Your profile data is encrypted. We never share your personal
                    information with third parties without consent.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <BaseModal
        open={skillModalOpen}
        title={skillMode === "teach" ? "Add Teaching Skill" : "Add Learning Skill"}
        onClose={() => setSkillModalOpen(false)}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Skill Name
            </label>
            <input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="e.g. Java, Node.js, Public Speaking"
              className="w-full rounded-xl bg-surface-dark border border-border-dark px-4 py-3 text-white placeholder:text-slate-500"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setSkillModalOpen(false)}
              className="flex-1 py-3 rounded-xl bg-surface-dark text-slate-300 font-bold"
            >
              Cancel
            </button>
            <button
              onClick={addSkill}
              className="flex-1 py-3 rounded-xl bg-primary text-white font-bold"
            >
              Add Skill
            </button>
          </div>
        </div>
      </BaseModal>

      <BaseModal
        open={editProfileOpen}
        title="Edit Profile"
        onClose={() => setEditProfileOpen(false)}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Full Name
            </label>
            <input
              value={editFullName}
              onChange={(e) => setEditFullName(e.target.value)}
              className="w-full rounded-xl bg-surface-dark border border-border-dark px-4 py-3 text-white"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Headline
            </label>
            <input
              value={editHeadline}
              onChange={(e) => setEditHeadline(e.target.value)}
              className="w-full rounded-xl bg-surface-dark border border-border-dark px-4 py-3 text-white"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Languages
            </label>
            <input
              value={editLanguages}
              onChange={(e) => setEditLanguages(e.target.value)}
              placeholder="EN, RU, UZ"
              className="w-full rounded-xl bg-surface-dark border border-border-dark px-4 py-3 text-white"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Avatar URL
            </label>
            <input
              value={editAvatarUrl}
              onChange={(e) => setEditAvatarUrl(e.target.value)}
              className="w-full rounded-xl bg-surface-dark border border-border-dark px-4 py-3 text-white"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-300 block mb-2">
              Short Bio
            </label>
            <textarea
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              rows={5}
              className="w-full rounded-xl bg-surface-dark border border-border-dark px-4 py-3 text-white resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setEditProfileOpen(false)}
              className="flex-1 py-3 rounded-xl bg-surface-dark text-slate-300 font-bold"
            >
              Cancel
            </button>
            <button
              onClick={saveProfileDetails}
              className="flex-1 py-3 rounded-xl bg-primary text-white font-bold"
            >
              Save Profile
            </button>
          </div>
        </div>
      </BaseModal>

      <Toast show={showToast} text={toastText} />
    </>
  );
}