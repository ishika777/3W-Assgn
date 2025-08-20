import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";
import UserCard from "./UserCard";
import { useState } from "react";
import { Pagination, PaginationItem } from "@/components/ui/pagination";

const Leaderboard = ({ users, activeUser, setActiveUser, claimPoints }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const sortedUsers = [...users].sort((a, b) => b.totalPoints - a.totalPoints);

    const usersPerPage = 10;
    const totalPages = Math.ceil(sortedUsers.length / usersPerPage);
    const startIndex = (currentPage - 1) * usersPerPage; // This must update whenever currentPage changes
    const currentUsers = sortedUsers.slice(startIndex, startIndex + usersPerPage);


    return (
        <Card className="shadow-2xl relative border-0 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-blue-50 overflow-hidden backdrop-blur-sm">
            <CardHeader className="absolute top-0 left-0 p-6 w-full bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 text-white pb-8 overflow-hidden">
                <CardTitle className="text-3xl font-black flex items-center gap-4 relative z-10">
                    <div className="p-2 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg">
                        <Trophy className="w-8 h-8 text-white drop-shadow-sm" />
                    </div>
                    <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                        Leaderboard
                    </span>
                    <Badge
                        variant="secondary"
                        className="ml-auto bg-white/15 backdrop-blur-sm text-white border-white/20 rounded-xl px-4 py-1 font-semibold shadow-lg"
                    >
                        {users.length} Players
                    </Badge>
                </CardTitle>
            </CardHeader>

            <CardContent className="p-8 mt-10 bg-gradient-to-b from-transparent to-slate-50/50">
                {sortedUsers.length === 0 ? (
                    <div className="text-center py-16">No users yet</div>
                ) : (
                    <>
                        <div className="space-y-6">
                            {currentUsers.map((user, idx) => (
                                <UserCard
                                    key={user._id}
                                    user={user}
                                    index={(currentPage - 1) * usersPerPage + idx} // Correct global index
                                    activeUser={activeUser}
                                    setActiveUser={setActiveUser}
                                    claimPoints={claimPoints}
                                />
                            ))}




                            {totalPages > 1 && (
                                <div className="mt-12 flex justify-center">
                                    <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-slate-200/60 shadow-xl p-2">
                                        <Pagination className="flex items-center gap-1">

                                            {/* Previous */}
                                            <PaginationItem
                                                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 
            ${currentPage > 1
                                                        ? 'cursor-pointer text-slate-600 hover:text-slate-800 hover:bg-slate-100/80 hover:scale-105 active:scale-95'
                                                        : 'text-slate-300 cursor-not-allowed'
                                                    }`}
                                                onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                </svg>
                                                <span className="hidden sm:inline">Previous</span>
                                                <span className="sm:hidden">Prev</span>
                                            </PaginationItem>

                                            {/* Page Numbers */}
                                            {Array.from({ length: totalPages }).map((_, i) => (
                                                <PaginationItem
                                                    key={i}
                                                    className={`px-4 py-3 rounded-xl font-bold text-sm flex items-center justify-center transition-all duration-300
              ${currentPage === i + 1
                                                            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg ring-2 ring-indigo-200'
                                                            : 'cursor-pointer text-slate-600 hover:text-slate-800 hover:bg-slate-100/80 hover:shadow-md'
                                                        }`}
                                                    onClick={() => setCurrentPage(i + 1)}
                                                    active={currentPage === i + 1}
                                                >
                                                    {i + 1}
                                                </PaginationItem>
                                            ))}

                                            {/* Next */}
                                            <PaginationItem
                                                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300
            ${currentPage < totalPages
                                                        ? 'cursor-pointer text-slate-600 hover:text-slate-800 hover:bg-slate-100/80 hover:scale-105 active:scale-95'
                                                        : 'text-slate-300 cursor-not-allowed'
                                                    }`}
                                                onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
                                            >
                                                <span className="hidden sm:inline">Next</span>
                                                <span className="sm:hidden">Next</span>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </PaginationItem>

                                        </Pagination>
                                    </div>
                                </div>
                            )}


                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
};

export default Leaderboard;
