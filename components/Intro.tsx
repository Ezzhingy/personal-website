"use client";

import Image from "next/image";
import Link from "next/link";

import headshoteugene from "../public/headshoteugene.jpeg";

export default function Intro() {
  return (
    <div
      id="home"
      className="box-border max-w-2xl mx-auto pt-24 sm:pt-20 text-darkBg dark:text-lightBg"
    >
      <div className="flex flex-col-reverse gap-8 m-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-8">
          <div className="leading-[5rem]">
            <h1 className="font-bold text-3xl text-start leading-[5rem]">
              Eugene Zhang
            </h1>
            <p className="leading-tight text-sm">
              "Don't worry, I'm a programmer. I know what I'm doing."
            </p>
          </div>
          <div className="flex gap-5">
            <Link
              href="https://www.linkedin.com/in/eugene-ezzhang"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/darklinkedin.svg"
                width={40}
                height={40}
                alt="LinkedIn link"
                className="cursor-pointer transition-transform hover:scale-110 dark:hidden"
              />
              <Image
                src="/lightlinkedin.svg"
                width={40}
                height={40}
                alt="LinkedIn link"
                className="cursor-pointer transition-transform hover:scale-110 hidden dark:block"
              />
            </Link>
            <Link
              href="https://github.com/Ezzhingy"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/darkgithub.svg"
                width={40}
                height={40}
                alt="GitHub link"
                className="cursor-pointer transition-transform hover:scale-110 dark:hidden"
              />
              <Image
                src="/lightgithub.svg"
                width={40}
                height={40}
                alt="GitHub link"
                className="cursor-pointer transition-transform hover:scale-110 hidden dark:block"
              />
            </Link>
            <Link
              href="mailto:e4zhang@uwaterloo.ca"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/darkemail.svg"
                width={40}
                height={40}
                alt="Email link"
                className="cursor-pointer transition-transform hover:scale-110 dark:hidden"
              />
              <Image
                src="/lightemail.svg"
                width={40}
                height={40}
                alt="Email link"
                className="cursor-pointer transition-transform hover:scale-110 hidden dark:block"
              />
            </Link>
          </div>
        </div>
        <Image
          src={headshoteugene}
          quality={40}
          sizes="200px"
          alt="Picture of the author"
          className="w-[200px] h-auto rounded-2xl"
          fetchPriority="high"
          priority
        />
      </div>
    </div>
  );
}
