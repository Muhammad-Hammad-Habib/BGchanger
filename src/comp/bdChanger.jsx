import { useState } from "react"

const BGchanger = () => {
    const [backgroud, setBackgroud] = useState("#4c6ea426")
    return (
        <div className="relative  w-full h-lvh  flex justify-center items-end" style={{ backgroundColor: backgroud }}>
            <div className="w-auto h-1/7 flex border-2 flex-wrap d mb-8 p-3 text-white border-teal-200 bg-teal-200 rounded-2xl shadow-xl/20 ring-2 ring-teal-300">
                <button className="ring-2 ring-white-300 rounded-full bg-green-500 w-auto px-6 m-2 hover:shadow-lg/30 inset-shadow-sm active:inset-shadow-gray-900" onClick={e => setBackgroud('#00c951')}>
                    GRENN
                </button>
                <button className="ring-2 ring-white-300 rounded-full bg-red-500 w-auto px-6 m-2 hover:shadow-lg/30 active:inset-shadow-lg/30 inset-shadow-sm active:inset-shadow-gray-900" onClick={e => setBackgroud('#fb2c36')} >
                    RED
                </button>
                <button className="ring-2 ring-white-300 rounded-full bg-blue-500 w-auto px-6 m-2 hover:shadow-lg/30 inset-shadow-sm active:inset-shadow-gray-900" onClick={e => setBackgroud('#2b7fff')}>
                    BLUE
                </button>
                <button className="ring-2 ring-white-300 rounded-full bg-black w-auto px-6 m-2 hover:shadow-lg/30 inset-shadow-sm active:inset-shadow-white" onClick={e => setBackgroud('black')}>
                    BLACK
                </button>
                <button className="ring-2 ring-white-300 rounded-full bg-orange-500 w-auto px-6 m-2 hover:shadow-lg/30 inset-shadow-sm active:inset-shadow-gray-900" onClick={e => setBackgroud('#ff6900')}>
                    ORANGE
                </button>
                <button className="ring-2 ring-white-300 rounded-full bg-purple-500 w-auto px-6 m-2 hover:shadow-lg/30 inset-shadow-sm active:inset-shadow-gray-900" onClick={e => setBackgroud('#ad46ff')}>
                    PURPLE
                </button>
                <button className="ring-2 ring-white-300 rounded-full bg-pink-500 w-auto px-6 m-2 hover:shadow-lg/30 inset-shadow-sm active:inset-shadow-gray-900" onClick={e => setBackgroud('#f6339a')}>
                    PINK
                </button>
            </div>
        </div>
    )
}
export default BGchanger