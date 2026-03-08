export default function ProfileSettings() {
  return (
    <div className="bg-card-dark border border-surface-dark rounded-2xl p-6 space-y-4">

      <h2 className="text-xl font-bold">
        Profile Information
      </h2>

      <div className="space-y-3">

        <input
          className="w-full bg-surface-dark p-3 rounded-xl"
          placeholder="Full Name"
        />

        <input
          className="w-full bg-surface-dark p-3 rounded-xl"
          placeholder="Email"
        />

        <textarea
          className="w-full bg-surface-dark p-3 rounded-xl"
          placeholder="Bio"
        />

      </div>

      <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold">
        Save Changes
      </button>

    </div>
  );
}