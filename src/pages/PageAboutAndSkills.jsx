import React from "react";
import Moi from "../moi";
import Compétence from "../compétence";

const PageAboutAndSkills = () => {
    return (
        <main className="page">
            <section className="section-container">
                <Moi />
            </section>
            <section className="section-container">
                <Compétence />
            </section>
        </main>
    );
};

export default PageAboutAndSkills;
