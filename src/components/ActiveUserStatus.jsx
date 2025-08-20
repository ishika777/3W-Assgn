import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";

const ActiveUserStatus = ({ activeUser }) => {
    return (
          <div className="bg-gradient-to-r from-white to-slate-50/30 rounded-2xl p-6 shadow-lg border border-slate-200/60 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            {activeUser ? (
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Avatar className="w-10 h-10 !bg-gradient-to-br from-blue-500 to-blue-600 ring-2 ring-blue-100 shadow-md">
                            <AvatarFallback className="text-white bg-transparent font-bold text-base">
                                {activeUser.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                    </div>
                    <p className="text-sm text-slate-700 font-medium">
                        Currently logged in as:{" "}
                        <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                            {activeUser.name}
                        </span>
                    </p>
                    <Badge variant="outline" className="ml-auto !border-green-400 !text-green-600 !bg-green-50 font-semibold px-3 py-1.5 shadow-sm hover:!bg-green-100 transition-colors">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                        Active
                    </Badge>
                </div>
            ) : (
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Avatar className="w-10 h-10 bg-gradient-to-br from-slate-300 to-slate-400 shadow-md">
                            <AvatarFallback className="text-slate-600 bg-transparent">
                                <User className="w-5 h-5" />
                            </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-slate-400 rounded-full border-2 border-white"></div>
                    </div>
                    <p className="text-sm text-slate-600 font-semibold bg-slate-50 px-3 py-1 rounded-md">No active user selected</p>
                    <Badge variant="outline" className="ml-auto border-slate-300 text-slate-600 bg-slate-50 font-semibold px-3 py-1.5 shadow-sm hover:bg-slate-100 transition-colors">
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div>
                        Guest
                    </Badge>
                </div>
            )}
        </div>
    );
};

export default ActiveUserStatus;