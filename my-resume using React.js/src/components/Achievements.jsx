
import resumeData from "../data/resumeData";
import Section from "./Section";

const profileLinks = {
  Codeforces: "https://codeforces.com/profile/Alfa.",
  CodeChef: "https://www.codechef.com/users/rizvy_99",
  AtCoder: "https://atcoder.jp/users/rIjVi",
  CSES: "https://cses.fi/user/227372"
};

function Achievements() {
  return (
    <>
      <Section id="competitions" title="Competitive Programming">

        <div className="achievement-list">
          {resumeData.competitions.map((item, index) => (
            <div className="achievement-item" key={index}>
              <span className="achievement-number">
                0{index + 1}
              </span>

              <p>{item}</p>
            </div>
          ))}
        </div>

      </Section>

      <Section id="profiles" title="Online Programming Profiles">

        <div className="profile-grid">
          {resumeData.codingProfiles.map((profile) => (
            <div className="profile-card" key={profile.platform}>

              <h3>{profile.platform}</h3>

              <a
                href={profileLinks[profile.platform]}
                target="_blank"
                rel="noreferrer"
              >
                @{profile.username} ↗
              </a>

              <p>{profile.rating}</p>
              <p>{profile.maximum}</p>
              <p>{profile.solved}</p>

            </div>
          ))}
        </div>

      </Section>
    </>
  );
}

export default Achievements;
