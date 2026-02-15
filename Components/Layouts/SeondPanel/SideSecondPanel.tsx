import React, { useEffect, useState } from "react";
import { DownIcon, RightIcon } from "../../SVG/IconsSVG";
import SidePanelSubLink from "./SidePanelSubLink";
import { useMediaQuery } from "react-responsive";
import { useRouter } from "next/router";

interface IProps {
  closeSideMenu: () => void;
}

export const SideSecondPanel: React.FC<IProps> = (props: any) => {
  const [aboutClose, setAboutClose] = useState(false);
  const [projectsClose, setProjectsClose] = useState(false);
  const [contactClose, setcontactClose] = useState(false);
  const [miscClose, setmiscClose] = useState(false);
  let isTabletOrMobile = useMediaQuery({ query: "(max-width: 943px)" });

  const router = useRouter();

  const [activeCurrentSubLink, setActiveCurrentSubLink] = useState("");
  useEffect(() => {
    // This code is inefficient and can be written better way, so feel free to raise a PR to the original Repository as your open source contribution
    let currentSubLink = window.location.href.split("/").pop();
    if (currentSubLink === "Experience") {
      setActiveCurrentSubLink("experience.css");
    } else if (currentSubLink === "Skills") {
      setActiveCurrentSubLink("skills.js");
    } else if (currentSubLink === "Projects") {
      setActiveCurrentSubLink("projects.ts");
    } else if (currentSubLink === "1") {
      setActiveCurrentSubLink("1");
    } else if (currentSubLink === "2") {
      setActiveCurrentSubLink("2");
    } else if (currentSubLink === "") {
      setActiveCurrentSubLink("index.html");
    } else if (currentSubLink === "Hobbies") {
      setActiveCurrentSubLink("Hobbies");
    } else if (currentSubLink === "Blogs") {
      setActiveCurrentSubLink("Blogs");
    } else if (currentSubLink === "Email") {
      setActiveCurrentSubLink("Email");
    } else if (currentSubLink === "Gaming") {
      setActiveCurrentSubLink("Gaming");
    } else if (currentSubLink === "Anime") {
      setActiveCurrentSubLink("Anime");
    } else if (currentSubLink === "Learning") {
      setActiveCurrentSubLink("Learning");
    } else if (currentSubLink === "Startup") {
      setActiveCurrentSubLink("Startup");
    }
  });

  return (
    <div className="menu-option overflow-hidden">
      <h5 className="myweight ">EXPLORER</h5>
      <div
        className="mb-5 pb-5 z-1 scrollbar "
        style={{ height: "84%", overflowY: "scroll" }}
      >
        <div className="menu-drop">
          <div className="box-click">
            <div
              className="flex pl-1 cursor-pointer"
              onClick={() => setAboutClose(!aboutClose)}
            >
              <div className="myweight flex-min topPadd">
                {!aboutClose ? <DownIcon /> : <RightIcon />}
              </div>
              <span className="myweight flex-auto">About</span>
            </div>
            {!aboutClose && (
              <div className="show-pre">
                <ul>
                  <li
                    onClick={() => {
                      router.push("/");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "index.html" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="index.html"
                      link="/"
                      icon={<span className="icons8-html-5"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Experience");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={`smallSide ${
                      activeCurrentSubLink === "experience.css" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="experience.css"
                      link="/Experience"
                      icon={<span className="icons8-css3"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Skills");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "skills.js" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="skills.js"
                      link="/Skills"
                      icon={<span className="icons8-javascript"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Projects");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={`smallSide ${
                      activeCurrentSubLink === "projects.ts" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="projects.ts"
                      link="/Projects"
                      icon={<span className="icons8-typescript"></span>}
                    />
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="menu-drop pt-1">
          <div className="box-click">
            <div
              className="flex pl-1 cursor-pointer"
              onClick={() => setProjectsClose(!projectsClose)}
            >
              <div className="myweight flex-min topPadd">
                {!projectsClose ? <DownIcon /> : <RightIcon />}
              </div>
              <span className="myweight flex-auto">Side Projects</span>
            </div>
            {!projectsClose && (
              <div className="show-pre">
                <ul>
                  <li
                    onClick={() => {
                      router.push("/Projects/1");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "1" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="Kisan.jsx"
                      link="/Projects/1"
                      icon={<span className="icons8-react"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Projects/2");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "2" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="HomeAutomation.ino"
                      link="/Projects/2"
                      icon={<span className="icons8-cplusplus"></span>}
                    />
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="menu-drop pt-1 ">
          <div className="box-click">
            <div
              className="flex pl-1 cursor-pointer"
              onClick={() => setcontactClose(!contactClose)}
            >
              <div className="myweight flex-min topPadd">
                {!contactClose ? <DownIcon /> : <RightIcon />}
              </div>
              <span className="myweight flex-auto">Contact</span>
            </div>
            {!contactClose && (
              <div className="show-pre">
                <ul>
                  <li
                    onClick={() => {
                      router.push("/Email");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "Email" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="Email.tsx"
                      link="/Email"
                      icon={<span className="icons8-gmail"></span>}
                    />
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="menu-drop pt-1 pb-12">
          <div className="box-click">
            <div
              className="flex pl-1 cursor-pointer"
              onClick={() => setmiscClose(!miscClose)}
            >
              <div className="myweight flex-min topPadd">
                {!miscClose ? <DownIcon /> : <RightIcon />}
              </div>
              <span className="myweight flex-auto">Misc</span>
            </div>
            {!miscClose && (
              <div className="show-pre">
                <ul>
                  <li
                    onClick={() => {
                      router.push("/Hobbies");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "Hobbies" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="Hobbies.cpp"
                      link="/Hobbies"
                      icon={<span className="icons8-cplusplus"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Gaming");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "Gaming" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="Gaming.sln"
                      link="/Gaming"
                      icon={<span className="icons8-c-sharp"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Anime");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "Anime" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="Anime.jsx"
                      link="/Anime"
                      icon={<span className="icons8-react"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Learning");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "Learning" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="Learning.ts"
                      link="/Learning"
                      icon={<span className="icons8-angularjs"></span>}
                    />
                  </li>
                  <li
                    onClick={() => {
                      router.push("/Startup");
                      isTabletOrMobile ? props.closeSideMenu() : null;
                    }}
                    className={` smallSide ${
                      activeCurrentSubLink === "Startup" ? "active" : ""
                    }`}
                  >
                    <SidePanelSubLink
                      name="Startup.js"
                      link="/Startup"
                      icon={<span className="icons8-nodejs"></span>}
                    />
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      {!isTabletOrMobile && (
        <ul className="bottom-links  pl-2">
          <li className="border-b border-solid border-gray-500 ">
            <span className="text-gray-400">All Rights Reserved. </span>
          </li>
          <li>
            <span className="text-gray-400"> Ⓒ Copyright 2023. </span>
          </li>
        </ul>
      )}
    </div>
  );
};
