import { ShareIcon } from "../icons/shareIcon";

interface cardProps {
  title: string;
  link: string;
  type: "twitter" | "Youtube";
}
export function Card({ title, link, type }: cardProps) {
  return (
    <div>
      <div className="rounded-md shadow-md bg-white border p-6 max-w-72 border-gray-100 min-w-72 min-h-52">
        <div className="flex justify-between items-center">
          <div className="flex gap-2 font-dark text-lg items-center">
            <div className="text-gray-500">
              <ShareIcon />
            </div>
            {title}
          </div>
          <div className="flex gap-2 text-gray-500">
            <a href={link} target="_blank">
              {" "}
              <ShareIcon />
            </a>

            <ShareIcon />
          </div>
        </div>
        <div className="pt-4">
          {type === "Youtube" ? (
            <iframe
              className="w-full"
              src={link.replace("watch", "embed").replace("?v=",'/')}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          ) : (
            <blockquote className="twitter-tweet ">
              <a href={link.replace('x.com','twitter.com')}></a>
            </blockquote>
          )}
        </div>
      </div>
    </div>
  );
}
