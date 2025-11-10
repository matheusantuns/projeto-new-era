function Loading() {
  return (
    <div className="fixed inset-0 bg-newera-black z-50 flex flex-col items-center justify-center">
      <div className="w-64 mb-4 overflow-hidden rounded-full">
        <div className="loading-bar"></div>
      </div>
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-newera-red rounded-full flex items-center justify-center">
          <span className="font-black text-white">NE</span>
        </div>
        <span className="text-2xl font-black">NEWERA</span>
      </div>
    </div>
  )
}

export default Loading