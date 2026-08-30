const AnnouncementBar = () => {
  return (
    <div className="w-full bg-brand-900 text-white">
      <div className="content-container flex items-center justify-center min-h-8 py-1.5 text-xsmall-regular tracking-wide">
        <p className="text-center leading-4">
          Official warranty
          <span className="mx-2 text-accent-400">·</span>
          Cash on Delivery
          <span className="mx-2 text-accent-400">·</span>
          Nationwide delivery
        </p>
      </div>
    </div>
  )
}

export default AnnouncementBar
