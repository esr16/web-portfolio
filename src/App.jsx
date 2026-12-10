import Carte from "./components/project_card.jsx";
import NavBar from "./components/navbar.jsx";
import Project1 from "./pages/project1.jsx";
import Project2 from "./pages/project2.jsx";
import Project3 from "./pages/project3.jsx";
import {useEffect, useState} from "react";

export default function App() {
    const [hash, setHash] = useState(window.location.hash);
    useEffect(() => {
        const onChange = () => setHash(window.location.hash);
        window.addEventListener("hashchange", onChange);
        return () => window.removeEventListener("hashchange", onChange);
    }, [])

    let page;
    if (hash === '#/project1') page = <Project1/>;
    else if (hash === '#/project2') page = <Project2/>;
    else if (hash === '#/project3') page = <Project3/>;
    else page = (
            <div className="flex min-h-screen flex-wrap py-6 px-24 justify-center gap-12 items-center">
                <Carte description={"Projet Funkytown"} titre={"Réseaux"} lien={"#/project1"}></Carte>
                <Carte description={"Projet systèmes"} titre={"Supervision Zabbix"} lien={"#/project2"}></Carte>
                <Carte description={"Projet MedGroup"} titre={"Réseaux et systèmes"} lien={"#/project3"}></Carte>
            </div>
        );

    return (
        <>
            <NavBar/>
            <main className="pt-20">
                {page}
            </main>
        </>
    );
}