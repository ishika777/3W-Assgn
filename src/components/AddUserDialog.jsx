import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, User, UserPlus, Sparkles } from "lucide-react";

const AddUserDialog = ({ newUser, setNewUser, addUser, isOpen, setIsOpen }) => {
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && newUser.trim()) {
            addUser();
        }
    };

    const isValidName = newUser.trim().length > 0;

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button className="!bg-gradient-to-r !from-blue-600 !to-blue-700 !hover:from-blue-700 !hover:to-blue-800 text-white shadow-lg hover:shadow-xl rounded-2xl px-8 py-3 flex items-center gap-2 transition-all duration-300 transform hover:scale-105 active:scale-95 border-0 font-medium">
                    <UserPlus className="w-5 h-5" />
                    Add New User
                </Button>
            </DialogTrigger>
            
            <DialogContent className="rounded-3xl border-0 shadow-2xl bg-white/95 backdrop-blur-lg p-0 overflow-hidden max-w-md mx-auto">
            
                <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 border-b border-slate-200/50 px-8 py-6 relative">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-sm">
                                <User className="w-6 h-6 text-blue-600" />
                            </div>
                            Add New User
                            <Badge variant="secondary" className="ml-auto bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border-0 px-3 py-1 rounded-full font-medium shadow-sm">
                                <Sparkles className="w-3 h-3 mr-1" />
                                New
                            </Badge>
                        </DialogTitle>
                        <p className="text-slate-600 text-sm mt-3 leading-relaxed font-medium">
                            Create a new user profile to join the leaderboard competition
                        </p>
                    </DialogHeader>
                </div>

                {/* Content */}
                <div className="px-8 py-8 space-y-6 bg-white">
                    <div className="space-y-4">
                        <label className="text-sm font-bold text-slate-700 block tracking-wide">
                            User Name
                        </label>
                        <div className="relative">
                            <Input
                                value={newUser}
                                onChange={(e) => setNewUser(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Enter a unique username"
                                className={`w-full rounded-2xl border-2 px-5 py-4 text-base transition-all duration-300 font-medium placeholder:text-slate-400 ${isValidName
                                        ? 'border-emerald-300 bg-emerald-50/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 text-emerald-900'
                                        : 'border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 hover:border-slate-300'
                                    }`}
                                autoFocus
                            />
                        </div>
                        {newUser.trim() && (
                            <div className="flex items-center gap-2.5 text-sm bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                <span className="text-emerald-700 font-semibold">Username looks perfect!</span>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button
                            onClick={addUser}
                            disabled={!isValidName}
                            className={`flex-1 rounded-2xl py-4 font-bold transition-all duration-300 transform active:scale-95 shadow-lg ${isValidName
                                    ? '!bg-gradient-to-r !from-blue-600 !to-blue-700 !hover:from-blue-700 !hover:to-blue-800 text-white hover:shadow-xl hover:scale-105'
                                    : '!bg-slate-200 !text-slate-400 cursor-not-allowed hover:shadow-none'
                                }`}
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add User
                        </Button>
                    </div>
                </div>

                {/* Footer tip */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-5 border-t border-blue-200/50">
                    <div className="flex items-start gap-3">
                        <div className="p-1.5 bg-blue-100 rounded-lg">
                            <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        </div>
                        <p className="text-sm text-blue-800 leading-relaxed font-medium">
                            <span className="font-bold">Pro tip:</span> Choose a memorable username that represents you in the leaderboard!
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AddUserDialog;