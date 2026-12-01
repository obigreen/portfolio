import React from 'react';
import {Container} from "../../../styles/Container";

import {S} from "./AboutMe_Styles"
import {SectionText} from "../../../components/SectionText";
import {FlexWrapper} from "../../../components/FlexWrapper";
import {GlitchTitle} from "../../../components/GlitchTitle";
import appLogo from "../../../assets/img/logo-for-my-app.svg";

export const AboutMe = () => {
    return (
        <S.AboutMe id={'about-me'}>
            <Container>
                <GlitchTitle>About Me</GlitchTitle>
                <S.AboutMePage>
                    <S.AboutMePageHeader>
                        <FlexWrapper gap={'5px'}>
                            <S.Close>_</S.Close>
                            <S.Close>X</S.Close>
                        </FlexWrapper>
                    </S.AboutMePageHeader>

                    <S.Article>
                        <S.Tag>&lt;article&gt;</S.Tag>
                        <FlexWrapper direction={'column'}>
                            <S.Ptitle>
                                <S.Tag>&lt;h1&gt;</S.Tag>
                                <h4>Hi! My name is Sergey</h4>
                                <S.Tag>&lt;/h1&gt;</S.Tag>
                            </S.Ptitle>

                            <S.Ptext>
                                <S.Tag>&lt;p <S.Class>class=<S.Green>"info"</S.Green></S.Class>&gt;</S.Tag>
                                <SectionText>
                                    Я frontend-разработчик почти с четырехлетнем опытом коммерческой работы. Работал над
                                    внутренней
                                    системой управления задачами на Angular, сейчас участвую в разработке AI-сервиса на
                                    Vue. Frontend моя
                                    основная специализация на сегодняшний день, с учетом реалий рынка я активно
                                    развиваюсь в full-stack разработке, изучаю архитектурный подход, создание диаграмм,
                                    разработку в связке с AI агентами. Несмотря на опыт работы с Angular, и работу с Vue
                                    на данный момент, лично для себя больше предпочитаю React, так как изначально вообще
                                    учился на этой библиотеке.
                                </SectionText>
                                <S.Tag>&lt;/p&gt;</S.Tag>
                            </S.Ptext>


                            <S.Ptext>
                                <S.Tag>&lt;p <S.Class>class=<S.Green>"my-development"</S.Green></S.Class>&gt;</S.Tag>
                                <SectionText>
                                    Развиваю собственное веб-приложение{" "}
                                    <S.AppLink href="https://tavelore.com/" target="_blank" rel="noopener noreferrer">
                                        <img src={appLogo} alt=""/>Tavelore
                                    </S.AppLink>{" "}
                                    для изучения иностранных языков. В нём можно собирать наборы пар слов, фраз и
                                    предложений, тот же формат подходит для терминов и других тем, хоть синонимы, хоть
                                    азбуку морзе. Развиваю его как
                                    full-stack-проект:
                                    клиентская часть на React и TypeScript, API на Node.js и Express, база данных
                                    MongoDB. Развернул его на своем Ubuntu VPS и настраивал Nginx, домен и HTTPS. Еще в
                                    разработке на данный момент одна небольшая игра с мультиплеером имеющая ряд
                                    уникальных конкурентных механик.
                                </SectionText>
                                <S.Tag>&lt;/p&gt;</S.Tag>
                            </S.Ptext>

                            <S.Ptext>
                                <S.Tag>&lt;p <S.Class>class=<S.Green>"ai"</S.Green></S.Class>&gt;</S.Tag>
                                <SectionText>
                                    Огромный опыт работы с ИИ, не только в разработке, но и в построении учебных
                                    процессов, составлении четких протоколов/инструкций, понимания слабых мест. В
                                    рабочем процессе использую AI-агентов для декомпозиции задач и
                                    автоматизации повторяющихся операций. По собственной инициативе также разрабатываю
                                    инструмент автоматизации для отдела вёрстки, проект пока в работе, разработка
                                    диаграммы, комбинация логических групп и назначение агентов на свой сегмент
                                    программы. При этом работаю с ИИ аккуратно и предпочитаю лишний раз не давать
                                    многокомплексную задачу разом или расширенные права как бы далеко в этом не ушли
                                    технологии, безопасность превыше.
                                </SectionText>
                                <S.Tag>&lt;/p&gt;</S.Tag>
                            </S.Ptext>

                        </FlexWrapper>
                        <S.Tag>&lt;/article&gt;</S.Tag>
                    </S.Article>
                </S.AboutMePage>
            </Container>
        </S.AboutMe>
    );
};



