import ProfileAbout from "./ProfileAbout";
import ProfileContacts from "./ProfileContacts";
import ProfileInformation from "./ProfileInformation";

function ProfileOverview({ profile }) {
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]">
      <ProfileInformation profile={profile} />

      <aside className="flex min-w-0 flex-col gap-5">
        <ProfileContacts contacts={profile.contacts} />

        <ProfileAbout bio={profile.bio} />
      </aside>
    </div>
  );
}

export default ProfileOverview;
