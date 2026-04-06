import React from 'react';
import Navbar from '../Pages/Navbar';
import HomeBanner from '../Component/HomeBanner';
import MakeItReal from '../Component/MakeItReal';

const HomeLayout = () => {
    return (
        <div>
            <nav>
                <Navbar></Navbar>
            </nav>
            <main>
                <section>
                    <HomeBanner></HomeBanner>
                </section>
                <section>
                    <MakeItReal></MakeItReal>
                </section>
            </main>
        </div>
    );
};

export default HomeLayout;