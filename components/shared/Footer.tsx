import Image from "next/image"
import Link from "next/link"

const Footer = () => {
  return (
    <footer className="border-t">
      <div className="flex-center wrapper flex-between flex flex-col gap-4 p-5 text-center sm:flex-row">
        <Link href='/' className="flex items-center gap-2">
          <Image 
            src="/assets/images/logo.svg"
            alt="logo"
            width={50}
            height={10}
          />
          <span className="font-bold text-xl">Ocassio</span>
        </Link>

        
      </div>
    </footer>
  )
}

export default Footer