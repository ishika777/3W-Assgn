import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { History, Award, X } from "lucide-react";

const HistoryDialog = ({ history, activeUser }) => {
    if (!activeUser) return null; // no active user, show nothing

    // Filter history to only include records where activeUser is from or to
    const filteredHistory = history.filter(
        (h) => h.from._id === activeUser._id || h.to._id === activeUser._id
    );

    // Format date like "Aug 20, 2025, 3:27 PM"
    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        const options = {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            hour12: true
        };
        return date.toLocaleString("en-US", options);
    };

    return (
        // <Dialog>
        //     <DialogTrigger asChild>
        //         <Button
        //             variant="secondary"
        //             className="bg-slate-600 hover:bg-slate-700 text-white shadow-lg rounded-xl px-6 py-3 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
        //         >
        //             <History className="w-4 h-4 mr-2" />
        //             History
        //         </Button>
        //     </DialogTrigger>
        //     <DialogContent className="sm:max-w-lg rounded-2xl border shadow-xl bg-white">
        //         <DialogHeader>
        //             <DialogTitle className="text-2xl font-bold text-slate-700 flex items-center gap-2">
        //                 <History className="w-6 h-6 text-slate-600" />
        //                 Claim History
        //             </DialogTitle>
        //         </DialogHeader>
        //         <ScrollArea className="h-72 mt-4">
        //             <div className="space-y-3">
        //                 {filteredHistory.length === 0 ? (
        //                     <div className="text-center py-8">
        //                         <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        //                         <p className="text-gray-500 font-medium">No relevant claims yet</p>
        //                         <p className="text-sm text-gray-400">Claim points or receive points to see history</p>
        //                     </div>
        //                 ) : (
        //                     filteredHistory.map((h, idx) => {
        //                         const fromActive = h.from._id === activeUser._id;
        //                         const toActive = h.to._id === activeUser._id;

        //                         let message;
        //                         if (fromActive) {
        //                             message = (
        //                                 <>
        //                                     You claimed{" "}
        //                                     <Badge variant="secondary" className="bg-blue-500 text-white mx-1">
        //                                         +{h.points}
        //                                     </Badge>
        //                                     points from <span className="font-semibold text-red-600">{h.to.name}</span>
        //                                 </>
        //                             );
        //                         } else if (toActive) {
        //                             message = (
        //                                 <>
        //                                     <span className="font-semibold text-red-600">{h.from.name}</span> claimed{" "}
        //                                     <Badge variant="secondary" className="bg-red-500 text-white mx-1">
        //                                         -{h.points}
        //                                     </Badge>
        //                                     points from you
        //                                 </>
        //                             );
        //                         }

        //                         return (
        //                             <div
        //                                 key={idx}
        //                                 className="bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm hover:bg-gray-100 transition-all duration-200"
        //                             >
        //                                 <div className="flex flex-col gap-1">
        //                                     <p className="text-sm text-gray-700">{message}</p>
        //                                     <p className="text-xs text-gray-400">{formatDate(h.createdAt)}</p>
        //                                 </div>
        //                             </div>
        //                         );
        //                     })
        //                 )}
        //             </div>
        //         </ScrollArea>
        //     </DialogContent>
        // </Dialog>

        <Dialog>
    <DialogTrigger asChild>
        <Button
            variant="secondary"
            className="group relative bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white shadow-2xl rounded-2xl px-8 py-4 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:-translate-y-1 border border-slate-600/20 backdrop-blur-sm"
        >
            <History className="w-5 h-5 mr-3 transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-semibold tracking-wide">History</span>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Button>
    </DialogTrigger>
    <DialogContent className="sm:max-w-2xl rounded-3xl border-0 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] bg-gradient-to-br from-white via-slate-50 to-gray-100 backdrop-blur-xl">
        <DialogHeader className="pb-6">
            <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 shadow-lg">
                    <History className="w-7 h-7 text-white" />
                </div>
                Claim History
            </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-80 mt-6 pr-2">
            <div className="space-y-4">
                {filteredHistory.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="relative mb-6">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 mx-auto flex items-center justify-center shadow-inner">
                                <Award className="w-10 h-10 text-gray-400" />
                            </div>
                            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 opacity-20 animate-pulse"></div>
                        </div>
                        <p className="text-gray-600 font-semibold text-lg mb-2">No relevant claims yet</p>
                        <p className="text-sm text-gray-500 bg-gray-100 rounded-full px-4 py-2 inline-block">Claim points or receive points to see history</p>
                    </div>
                ) : (
                    filteredHistory.map((h, idx) => {
                        const fromActive = h.from._id === activeUser._id;
                        const toActive = h.to._id === activeUser._id;

                        let message;
                        if (fromActive) {
                            message = (
                                <>
                                    You claimed{" "}
                                    <Badge variant="secondary" className="bg-gradient-to-r from-emerald-500 to-green-500 text-white mx-2 px-3 py-1 rounded-full shadow-lg font-bold text-xs tracking-wide">
                                        +{h.points}
                                    </Badge>
                                    points from <span className="font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-lg">{h.to.name}</span>
                                </>
                            );
                        } else if (toActive) {
                            message = (
                                <>
                                    <span className="font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-lg">{h.from.name}</span> claimed{" "}
                                    <Badge variant="secondary" className="bg-gradient-to-r from-red-500 to-rose-500 text-white mx-2 px-3 py-1 rounded-full shadow-lg font-bold text-xs tracking-wide">
                                        -{h.points}
                                    </Badge>
                                    points from you
                                </>
                            );
                        }

                        return (
                            <div
                                key={idx}
                                className="group relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                                <div className="relative flex flex-col gap-3">
                                    <p className="text-gray-800 font-medium leading-relaxed">{message}</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"></div>
                                        <p className="text-xs text-gray-500 font-medium bg-gray-100 rounded-full px-3 py-1">{formatDate(h.createdAt)}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </ScrollArea>
    </DialogContent>
</Dialog>
    );
};

export default HistoryDialog;
