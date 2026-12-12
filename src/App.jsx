import Carte from "./components/project_card.jsx";
import NavBar from "./components/navbar.jsx";
import Project1 from "./pages/project1.jsx";
import Project2 from "./pages/project2.jsx";
import Project3 from "./pages/project3.jsx";
import Project4 from "./pages/project4.jsx";
import Project5 from "./pages/project5.jsx";
import About from "./pages/about.jsx";
import Contact from "./pages/contact.jsx";
import {useEffect, useState} from "react";
import imageNetwork from "./assets/image-network.jpg";
import imageSupervision from "./assets/image-supervision.jpg";
import imageSystem from "./assets/image-system.jpg";
import imageRecherche from "./assets/image-rechercheop.jpg";
import imageDAD from "./assets/image-Dad.jpg";
import { useLang } from "./anglaisContexte.jsx";


export default function App() {
    const {t} = useLang();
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
    else if (hash === '#/about') page = <About/>;
    else if (hash === '#/contact') page = <Contact/>;
    else if (hash === '#/project4') page = <Project4/>;
    else if (hash === '#/project5') page = <Project5/>;
    else page = (
            <>
                <div className="flex flex-col items-center gap-4 pt-12 text-center">
                    <h1 className="text-5xl text-accent-soft">{t("home.title")}</h1>
                    <div className="h-1 w-16 rounded-full bg-accent" />
                    <p className="max-w-2xl text-accent">
                        {t("home.subtitle")}
                    </p>
                </div>

                <div className="flex flex-wrap py-12 px-24 justify-center gap-12 items-center">
                    <Carte description={t("card1.desc")} titre={t("card1.title")} lien={"#/project1"} image={imageNetwork}></Carte>
                    <Carte description={t("card2.desc")} titre={t("card2.title")} lien={"#/project2"} image={imageSupervision}></Carte>
                    <Carte description={t("card3.desc")} titre={t("card3.title")} lien={"#/project3"} image={imageSystem}></Carte>
                    <Carte description={t("card4.desc")} titre={t("card4.title")} lien={"#/project4"} image={imageDAD}></Carte>
                    <Carte description={t("card5.desc")} titre={t("card5.title")} lien={"#/project5"} image={imageRecherche}></Carte>
                </div>
            </>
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