import React from "react";
import bookIcon from "../../assets/open book.png";
import idIcon from "../../assets/Id.png";
import locationIcon from "../../assets/location.png";
import isbnIcon from "../../assets/ISBN.png";
import dateIcon from "../../assets/date.png";
import user from "../../assets/userblue.png"

type RackViewsProps = {
    book?: any;
    status: "Available" | "Issued";
    onClose: () => void;
};

const RackViews: React.FC<RackViewsProps> = ({ book, status, onClose }) => {
    const bookData = book || {};

    console.log("open books on rack :", bookData);

    return (
        <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50  overflow-y-auto scrollbar-hide"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="w-full max-w-3xl rounded-3xl bg-white p-3 px-5 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">
                <div className="flex items-center gap-3 px-5 py-4 ">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                        <img src={bookIcon} className="w-5 h-5" />
                    </div>

                    <div>
                        <h2 className="font-bold text-gray-900">Book Details</h2>
                        <p className="text-xs text-gray-400">
                            View detailed information about the book, including its current status and issue history.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="ml-auto text-gray-500 hover:bg-gray-100 rounded-lg px-2 py-1"
                    >
                        ✕
                    </button>
                </div>
                <div className="p-5 space-y-5">
                    <div className="bg-indigo-50 rounded-xl p-4 border  ">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-lg">
                                    {bookData.title || 'Unknown Title'}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    by {bookData.author || 'Unknown Author'}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${status === "Issued"
                                            ? "bg-red-500 text-white"
                                            : "bg-green-500 text-white"
                                        }`}
                                >
                                    {status}
                                </span>

                                <span className="px-3 py-1 rounded-full text-xs bg-purple-100 text-purple-700">
                                    {bookData.category || 'General'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <img src={idIcon} className="w-4 h-4" />
                                <span className="text-gray-500">Book ID</span>
                            </div>
                            <span className="font-semibold">
                                {bookData.bookId || bookData._id?.slice(-4) || 'N/A'}
                            </span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <img src={locationIcon} className="w-4 h-4" />
                                <span className="text-gray-500">Shelf Number</span>
                            </div>
                            <span className="font-semibold">
                                {bookData.shelfNumber || 'N/A'}
                            </span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <img src={isbnIcon} className="w-4 h-4" />
                                <span className="text-gray-500">Stock Info</span>
                            </div>
                            <span className="font-semibold">
                                Qty: {bookData.quantity || 1} | Avail: {bookData.available ?? (bookData.quantity - (bookData.issued || 0))}
                            </span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <img src={bookIcon} className="w-4 h-4 " />
                                <span className="text-gray-500">Category</span>
                            </div>
                            <span className="font-semibold">
                                {bookData.category || 'General'}
                            </span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <img src={dateIcon} className="w-4 h-4" />
                                <span className="text-gray-500">Issued Count</span>
                            </div>
                            <span className="font-semibold">
                                {bookData.issued || 0} issued
                            </span>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <img src={dateIcon} className="w-4 h-4" />
                                <span className="text-gray-500">Damaged Book Count</span>
                            </div>
                            <span className="font-semibold">
                                {bookData.damagedQuantity || 0} Damage{bookData.damagedQuantity > 1 ? "d" : " "}
                            </span>
                        </div>

                    </div>

                    {(status === "Issued" || bookData.issued > 0) && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-2 ">
                            <p className="text-red-600 font-semibold">Stock Status</p>

                            <div className="flex justify-between text-sm">
                                <span>Total Quantity</span>
                                <b>{bookData.quantity || 1}</b>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span>Issued</span>
                                <b className="text-red-600">{bookData.issued || 0}</b>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span>Available</span>
                                <b className="text-green-600">{bookData.available ?? (bookData.quantity - (bookData.issued || 0))}</b>
                            </div>

                            <span className="inline-block mt-2 px-3 py-1 bg-gray-200 text-xs rounded-full">
                                {bookData.status}
                            </span>
                        </div>
                    )}
                    <div>
                        <h4 className=" font-semibold mb-2">Stock History</h4>

                        <div className="  border border-gray-200 rounded-xl p-3 flex justify-between items-center">
                            <div>
                                <div className="flex">
                                    
                         <img src={user} alt=""  className="w-4 h-4"/>

                                <p className="font-medium px-3">
                                    Current Stock
                                </p>
                                </div>
                                <p className="text-xs text-gray-400 px-7">
                                    {bookData.issued > 0 
                                        ? `${bookData.issued} issued out of ${bookData.quantity || 1}`
                                        : "All copies available"}
                                </p>
                            </div>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${bookData.issued > 0
                                        ? "bg-red-100 text-red-600"
                                        : "bg-green-100 text-green-600"
                                    }`}
                            >
                                {bookData.issued > 0 ? `${bookData.issued} Issued` : "All Available"}
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RackViews;