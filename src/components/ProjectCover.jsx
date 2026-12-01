/** Aperçu d'un projet : capture, écrans de téléphone, ou phrase quand il n'y a pas encore d'image. */
export default function ProjectCover({ project }) {
  const [cover] = project.images

  if (!cover) {
    return (
      <div className="flex aspect-[16/10] items-end bg-panel p-6 text-white">
        <p className="max-w-[16rem] text-2xl font-bold leading-tight">Une base PostgreSQL, plusieurs écoles</p>
      </div>
    )
  }

  if (project.phoneScreens) {
    return (
      <div className="flex aspect-[16/10] justify-center gap-[3.5%] overflow-hidden bg-sun px-[5%] pt-[6%]">
        {project.images.slice(0, 3).map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            className="w-[31%] self-start rounded-t-xl border-x-4 border-t-4 border-night"
          />
        ))}
      </div>
    )
  }

  return <img src={cover} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
}
