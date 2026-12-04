export default function AuthBear() {
  return (
    <div className="pointer-events-none absolute -top-24 left-1/2 z-20 -ml-24 h-24 w-48">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-10 top-4 h-28 w-28 animate-[rise_0.8s_ease-out_both]">
          <span className="absolute -top-2 left-1 h-9 w-9 rounded-full bg-[#B9784A]">
            <span className="absolute inset-2 rounded-full bg-[#E9B58D]" />
          </span>
          <span className="absolute -top-2 right-1 h-9 w-9 rounded-full bg-[#B9784A]">
            <span className="absolute inset-2 rounded-full bg-[#E9B58D]" />
          </span>
          <div className="absolute inset-0 rounded-full bg-[#C98B5B]">
            <span className="absolute left-[30px] top-6 h-3 w-3 rounded-full bg-[#3B2314]" />
            <span className="absolute right-[30px] top-6 h-3 w-3 rounded-full bg-[#3B2314]" />
            <span className="absolute left-3 top-[42px] h-3 w-4 rounded-full bg-[#F4A58A]/60" />
            <span className="absolute right-3 top-[42px] h-3 w-4 rounded-full bg-[#F4A58A]/60" />
            <div className="absolute left-1/2 top-9 h-11 w-16 -translate-x-1/2 rounded-full bg-[#F1D5B5]">
              <span className="absolute left-1/2 top-1 h-3 w-5 -translate-x-1/2 rounded-full bg-[#3B2314]" />
            </div>
          </div>
        </div>
      </div>
      <span className="absolute -bottom-2 left-3 h-10 w-14 animate-[fadein_0.3s_ease-out_0.8s_both] rounded-full bg-[#C98B5B]" />
      <div className="absolute -right-10 bottom-0 h-24 w-[120px] animate-[fadein_0.3s_ease-out_0.8s_both] overflow-hidden">
        <div className="absolute -bottom-4 left-8 h-20 w-11 origin-bottom animate-[wave_0.7s_ease-in-out_infinite] rounded-full bg-[#C98B5B]">
          <span className="absolute left-1/2 top-3 h-4 w-5 -translate-x-1/2 rounded-full bg-[#E9B58D]" />
        </div>
      </div>
    </div>
  );
}
