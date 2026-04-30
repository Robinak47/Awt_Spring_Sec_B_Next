import Image from "next/image";

export default function Info() {
    return (
        <>

            <div style={{
                //backgroundImage: "url(https://imgs.search.brave.com/FuG1U392JRIVSZqFwdufCakgPIUCl_dJp-ln8f2vZdU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvODkx/MjE2MDMvcGhvdG8v/YXBwbGUuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPUJsempY/ekJoeVZldWRPdUd4/YjZabGkwbjVwMGlP/bm1fSG5wdkRPOW9H/Snc9)"
            }}>

                <div className=" p-4 text-center-xl text-bold-800 text-green-500">
                    <h1>Information Page</h1>
                    <p>This page provides information about our services and offerings.</p>
                </div>

                <div className="p-4 text-center text-xl font-bold text-green-500">
                    <Image
                        src="https://imgs.search.brave.com/FuG1U392JRIVSZqFwdufCakgPIUCl_dJp-ln8f2vZdU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvODkx/MjE2MDMvcGhvdG8v/YXBwbGUuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPUJsempY/ekJoeVZldWRPdUd4/YjZabGkwbjVwMGlP/bm1fSG5wdkRPOW9H/Snc9"
                        alt="Information Image"
                        width={1000}
                        height={250}
                        quality={100}
                        sizes="(max-width: 1000px) 100vw, 750px"
                        className="mx-auto rounded-lg"
                    />
                </div>

            </div>


        </>


    )
}