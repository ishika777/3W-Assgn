import React, { useEffect, useState } from "react";
import AddUserDialog from "./components/AddUserDialog";
import HistoryDialog from "./components/HistoryDialog";
import Leaderboard from "./components/Leaderboard";
import ActiveUserStatus from "./components/ActiveUserStatus";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import axios from "axios";

export default function App() {
    const [users, setUsers] = useState([]);
    const [activeUser, setActiveUser] = useState(null);
    const [history, setHistory] = useState([]);

    const [newUser, setNewUser] = useState("");
    const [addUserDialogOpen, setAddUserDialogOpen] = useState(false);

    const [previewClaim, setPreviewClaim] = useState(null); // { targetUser, pointsToClaim }
    const [loading, setLoading] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;
    console.log(apiUrl)

    // Fetch users
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get(`${apiUrl}/api/users`);
                if (res.data.success) {
                    setUsers(res.data.data);
                    setHistory(res.data.history);
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };
        fetchUsers();
    }, [apiUrl]);

    // Add new user
    const addUser = async () => {
        if (!newUser.trim()) return;
        try {
            const res = await axios.post(`${apiUrl}/api/users`, { name: newUser }, {
                headers: { "Content-Type": "application/json" }
            });
            if (res.data.success) {
                setUsers(res.data.data);
            }
            setNewUser("");
            setAddUserDialogOpen(false);
        } catch (error) {
            console.error("Error adding user:", error);
        }
    };

    // Step 1: Prepare claim (just preview)
    const prepareClaim = (targetUserId) => {
        if (!activeUser || activeUser._id === targetUserId) return;

        const targetUser = users.find(u => u._id === targetUserId);
        if (!targetUser || targetUser.totalPoints === 0) return;

        const maxClaimable = Math.min(10, targetUser.totalPoints);
        const pointsToClaim = Math.floor(Math.random() * maxClaimable) + 1;

        setPreviewClaim({ targetUser, pointsToClaim });
    };

    // Step 2: Confirm claim (send to backend)
    const confirmClaim = async () => {
        if (!previewClaim) return;
        setLoading(true);
        try {
            const res = await axios.post(`${apiUrl}/api/claim`, {
                fromUserId: previewClaim.targetUser._id,
                toUserId: activeUser._id,
                points: previewClaim.pointsToClaim,
            }, {
                headers: { "Content-Type": "application/json" }
            });

            if (res.data.success) {
                console.log("Claim successful:", res.data);
                setUsers(res.data.users);
                setHistory(res.data.newHistory);
            }
            setPreviewClaim(null);
        } catch (error) {
            console.error("Error claiming points:", error);
        } finally {
            setLoading(false);
            setPreviewClaim(null);
        }
    };

    return (
        <div className="min-h-screen min-w-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-7xl font-black bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 bg-clip-text text-transparent mb-6 tracking-tighter leading-tight">
                        Leaderboard
                    </h1>
                    <p className="text-slate-600 text-2xl font-medium max-w-3xl mx-auto leading-relaxed">
                        Track progress, compete with friends, and reach new heights
                    </p>
                    <div className="flex items-center justify-center mt-8 gap-2">
                        <div className="w-8 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                        <div className="w-4 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                        <div className="w-8 h-2 bg-gradient-to-r from-pink-500 to-red-500 rounded-full"></div>
                    </div>
                </div>

                {/* Action Bar */}
                <div className="flex justify-between items-center flex-wrap gap-6 bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/60 p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <AddUserDialog
                        newUser={newUser}
                        setNewUser={setNewUser}
                        addUser={addUser}
                        isOpen={addUserDialogOpen}
                        setIsOpen={setAddUserDialogOpen}
                    />
                    <HistoryDialog history={history} activeUser={activeUser} />
                </div>

                {/* Active User Status */}
                <div className="transform hover:scale-[1.01] transition-all duration-300">
                    <ActiveUserStatus activeUser={activeUser} />
                </div>

                <div className="bg-white/90 backdrop-blur-2xl rounded-[2rem] border border-slate-200/60 shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500">

                    <Leaderboard
                        users={users}
                        activeUser={activeUser}
                        setActiveUser={setActiveUser}
                        claimPoints={prepareClaim}
                    />
                </div>

                {/* {previewClaim && (
            <Dialog open={!!previewClaim} onOpenChange={() => setPreviewClaim(null)}>
                <DialogContent className="bg-white/95 backdrop-blur-2xl border-slate-200 text-slate-800 max-w-lg rounded-3xl shadow-2xl">
                    <DialogHeader className="pb-6">
                        <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                                <span className="text-white">⚡</span>
                            </div>
                            Confirm Claim
                        </DialogTitle>
                    </DialogHeader>
                    
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200/60 my-6 shadow-inner">
                        <p className="text-slate-700 text-lg leading-relaxed text-center">
                            You're about to claim{' '}
                            <span className="inline-flex items-center font-black text-3xl bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent px-4 py-2 bg-emerald-50 rounded-2xl border-2 border-emerald-200 mx-2 shadow-sm">
                                {previewClaim.pointsToClaim}
                            </span>
                            {' '}points from{' '}
                            <span className="font-bold text-slate-800 bg-slate-200/80 px-3 py-1 rounded-xl">
                                {previewClaim.targetUser.name}
                            </span>
                        </p>
                    </div>
                    
                    <div className="flex gap-4 justify-end pt-4">
                        <Button 
                            onClick={confirmClaim} 
                            disabled={loading}
                            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed border-0"
                        >
                            {loading ? (
                                <span className="flex items-center gap-3">
                                    <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Processing...
                                </span>
                            ) : (
                                <span className="flex items-center gap-3">
                                    <span className="text-lg">✨</span>
                                    Confirm Claim
                                </span>
                            )}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        )} */}


                {previewClaim && (
                    <Dialog open={!!previewClaim} onOpenChange={() => setPreviewClaim(null)}>
                        <DialogContent className="bg-white/95 backdrop-blur-2xl border-slate-200 text-slate-800 max-w-lg rounded-3xl shadow-2xl p-6">

                            <DialogHeader className="pb-4">
                                <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                                        <span className="text-white">⚡</span>
                                    </div>
                                    Confirm Claim
                                </DialogTitle>
                            </DialogHeader>

                            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 border border-slate-200/60 shadow-inner text-center">
                                <p className="text-slate-700 text-lg leading-relaxed">
                                    You're about to claim{' '}
                                    <span className="inline-flex items-center font-black text-3xl bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent px-4 py-2 bg-emerald-50 rounded-2xl border-2 border-emerald-200 mx-2 shadow-sm">
                                        {previewClaim.pointsToClaim}
                                    </span>
                                    points from{' '}
                                    <span className="font-bold text-2xl mt-4 text-slate-800 bg-slate-200/80 px-3 py-1 rounded-xl">
                                        {previewClaim.targetUser.name}
                                    </span>
                                </p>
                            </div>

                            <div className="flex justify-end gap-4 pt-4">
                                <Button
                                    onClick={confirmClaim}
                                    disabled={loading}
                                    className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed border-0"
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-3">
                                            <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Processing...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-3">
                                            <span className="text-lg">✨</span>
                                            Confirm Claim
                                        </span>
                                    )}
                                </Button>
                            </div>

                        </DialogContent>
                    </Dialog>
                )}


                {/* Floating Background Elements */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                    {/* Geometric shapes */}
                    <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-200/40 to-indigo-300/40 rounded-3xl blur-xl animate-bounce slow"></div>
                    <div className="absolute top-1/3 right-20 w-48 h-48 bg-gradient-to-br from-purple-200/30 to-pink-300/30 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-emerald-200/40 to-teal-300/40 rounded-2xl blur-xl animate-bounce delay-1000"></div>
                    <div className="absolute bottom-20 right-1/3 w-24 h-24 bg-gradient-to-br from-amber-200/50 to-orange-300/50 rounded-full blur-lg animate-pulse delay-500"></div>

                    {/* Grid pattern */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(148_163_184/0.15)_1px,transparent_0)] bg-[length:24px_24px]"></div>
                </div>
            </div>
        </div>


    );
}
