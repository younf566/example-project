const classmates = [
    { id: 1, name: "Alex Kim", hobby: "digital art jams", emoji: "🎨" },
    { id: 2, name: "Jordan Lee", hobby: "bouldering adventures", emoji: "🧗" },
    { id: 3, name: "Sam Patel", hobby: "retro game nights", emoji: "🕹️" }
];

const App = () => (
    <main className="app-shell">
        <header className="app-header">
            <h1>Class Profiles</h1>
            <p>Meet a few classmates and what they are into after hours.</p>
        </header>
        <section className="profile-grid">
            {classmates.map(({ id, name, hobby, emoji }) => (
                <ProfileCard key={id} name={name} hobby={hobby} emoji={emoji} />
            ))}
        </section>
    </main>
);

const rootNode = document.getElementById("root");
const root = ReactDOM.createRoot(rootNode);
root.render(<App />);
