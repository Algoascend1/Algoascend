export default function BlobBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

      {/* Main Blob */}
      <div
        className="
          absolute
          top-[8vh]
          left-1/2
          -translate-x-1/2
          w-72 h-72
          sm:w-96 sm:h-96
          md:w-[32rem] md:h-[32rem]
          lg:w-[40rem] lg:h-[40rem]
          xl:w-[46rem] xl:h-[46rem]
          bg-blue-600
          opacity-40
          blur-3xl
          blob-shape
        "
      />

      {/* Second Blob */}
      <div
        className="
          absolute
          top-[55vh]
          left-[5%]
          w-52 h-52
          sm:w-72 sm:h-72
          md:w-80 md:h-80
          lg:w-[28rem] lg:h-[28rem]
          bg-indigo-500
          opacity-30
          blur-3xl
          blob-shape
        "
      />

      {/* Third Blob */}
      <div
        className="
          absolute
          top-[110vh]
          right-[5%]
          w-48 h-48
          sm:w-64 sm:h-64
          md:w-80 md:h-80
          lg:w-[26rem] lg:h-[26rem]
          bg-purple-600
          opacity-30
          blur-3xl
          blob-shape
        "
      />

    </div>
  );
}