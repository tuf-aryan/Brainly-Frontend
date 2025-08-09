export function InputBox({  placeholder , ref }: { placeholder:string ; ref?:any}) {
  return (
    <div className="my-4 flex flex-col justify-center">
      <input
        ref={ref}
        placeholder={placeholder}
        type="text"
        className="px-4 py-2 my-1 mx-5 rounded-lg border-gray-500 border truncate"
      ></input>
    </div>
  );
}