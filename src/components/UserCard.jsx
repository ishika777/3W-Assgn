// import React from "react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Trophy, Plus, User, Award, Crown, Medal, Star } from "lucide-react";


// const UserCard = ({ user, index, activeUser, setActiveUser, claimPoints }) => {
//     const getRankIcon = (index) => {
//         switch (index) {
//             case 0:
//                 return <Crown className="w-5 h-5 text-yellow-500 drop-shadow-sm" />;
//             case 1:
//                 return <Medal className="w-5 h-5 text-gray-500 drop-shadow-sm" />;
//             case 2:
//                 return <Award className="w-5 h-5 text-orange-500 drop-shadow-sm" />;
//             default:
//                 return <Star className="w-4 h-4 text-gray-400 drop-shadow-sm" />;
//         }
//     };

//     const getRankBadgeColor = (index) => {
//         switch (index) {
//             case 0:
//                 return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg shadow-yellow-500/30";
//             case 1:
//                 return "bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/30";
//             case 2:
//                 return "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30";
//             default:
//                 return "bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 shadow-md";
//         }
//     };

//     const getCardGradient = (index) => {
//         switch (index) {
//             case 0:
//                 return "bg-gradient-to-r from-yellow-50 via-white to-yellow-50 border-yellow-200/50 hover:border-yellow-300 hover:shadow-yellow-500/20";
//             case 1:
//                 return "bg-gradient-to-r from-gray-50 via-white to-gray-50 border-gray-200/50 hover:border-gray-300 hover:shadow-gray-500/20";
//             case 2:
//                 return "bg-gradient-to-r from-orange-50 via-white to-orange-50 border-orange-200/50 hover:border-orange-300 hover:shadow-orange-500/20";
//             default:
//                 return "bg-gradient-to-r from-slate-50 via-white to-blue-50 border-gray-200/50 hover:border-blue-300/50 hover:shadow-blue-500/10";
//         }
//     };

//     return (
//         <div className={`group ${getCardGradient(index)} p-6 rounded-2xl border-2 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 backdrop-blur-sm relative overflow-hidden`}>
//             <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-white/20 pointer-events-none"></div>
//             <div className="relative z-10 flex justify-between items-center">
//                 <div className="flex items-center gap-5">
//                     <div className="flex items-center gap-4">
//                         <Badge className={`${getRankBadgeColor(index)} px-3 py-2 rounded-2xl font-black text-sm tracking-wide`}>
//                             #{index + 1}
//                         </Badge>
//                         <div className="p-1 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm">
//                             {getRankIcon(index)}
//                         </div>
//                     </div>
//                     <Avatar className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg ring-4 ring-white/50">
//                         <AvatarFallback className="text-white bg-gradient-to-br from-blue-400 to-blue-500 font-black text-lg">
//                             {user.name.charAt(0).toUpperCase()}
//                         </AvatarFallback>
//                     </Avatar>
//                     <div className="space-y-1">
//                         <h3 className="font-black text-gray-800 text-xl tracking-tight">{user.name}</h3>
//                         <div className="flex items-center gap-2">
//                             <div className="p-1 rounded-lg bg-blue-100/80 backdrop-blur-sm">
//                                 <Trophy className="w-4 h-4 !text-blue-600 drop-shadow-sm" />
//                             </div>
//                             <span className="font-black !text-blue-700 text-lg">{user.totalPoints}</span>
//                             <span className="text-gray-600 text-sm font-semibold">points</span>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="flex gap-4">
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         className="relative border-2 border-gray-300 text-gray-700 rounded-xl px-6 py-3 font-bold transition-all duration-500 transform hover:scale-105 hover:text-white shadow-lg hover:shadow-xl hover:shadow-gray-500/25 backdrop-blur-sm bg-gradient-to-r from-white/90 to-gray-50/80 hover:from-gray-700 hover:to-gray-800 disabled:opacity-60 disabled:hover:scale-100 disabled:hover:text-gray-700 overflow-hidden"
//                         onClick={() => setActiveUser(user)}
//                         disabled={activeUser && activeUser._id === user._id}
//                     >
//                         <div className="absolute inset-0 bg-gradient-to-r from-gray-500/0 via-gray-400/20 to-gray-500/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700 ease-out"></div>
//                         <div className="relative z-10 flex items-center">
//                             <div className="p-1 rounded-lg bg-gray-100/60 hover:bg-white/50 transition-colors duration-300 mr-2">
//                                 <User className="w-4 h-4 drop-shadow-sm" />
//                             </div>
//                             <span className="tracking-wide">Login</span>
//                         </div>
//                     </Button>



//                     <Button
//                         size="sm"
//                         className="!bg-gradient-to-r !from-green-600 !to-green-700 !hover:from-green-700 !hover:to-green-800 !text-white rounded-xl px-5 py-3 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-bold backdrop-blur-sm"
//                         onClick={() => claimPoints(user._id)}
//                         disabled={
//                             !activeUser ||               // no one logged in
//                             activeUser._id === user._id || // cannot claim from yourself
//                             user.totalPoints <= 0          // cannot claim if target has 0 points
//                         }

//                     >
//                         <Plus className="w-4 h-4 mr-2" />
//                         Claim Points
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     );
// };


// export default UserCard;

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Plus, User, Award, Crown, Medal, Star } from "lucide-react";


const UserCard = ({ user, index, activeUser, setActiveUser, claimPoints }) => {
    const isTopThree = index < 3;
    
    const getRankIcon = (index) => {
        switch (index) {
            case 0:
                return <Crown className="w-6 h-6 text-yellow-500 drop-shadow-lg animate-pulse" />;
            case 1:
                return <Medal className="w-6 h-6 text-gray-500 drop-shadow-lg" />;
            case 2:
                return <Award className="w-6 h-6 text-orange-500 drop-shadow-lg" />;
            default:
                return <Star className="w-4 h-4 text-gray-400 drop-shadow-sm" />;
        }
    };

    const getRankBadgeColor = (index) => {
        switch (index) {
            case 0:
                return "bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white shadow-2xl shadow-yellow-500/50 ring-4 ring-yellow-300/30";
            case 1:
                return "bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 text-white shadow-2xl shadow-gray-500/50 ring-4 ring-gray-300/30";
            case 2:
                return "bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-white shadow-2xl shadow-orange-500/50 ring-4 ring-orange-300/30";
            default:
                return "bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 shadow-md";
        }
    };

    const getCardGradient = (index) => {
        switch (index) {
            case 0:
                return "bg-gradient-to-br from-yellow-100 via-yellow-50 to-white border-yellow-300/70 hover:border-yellow-400 hover:shadow-yellow-500/30 ring-2 ring-yellow-200/40";
            case 1:
                return "bg-gradient-to-br from-gray-100 via-gray-50 to-white border-gray-300/70 hover:border-gray-400 hover:shadow-gray-500/30 ring-2 ring-gray-200/40";
            case 2:
                return "bg-gradient-to-br from-orange-100 via-orange-50 to-white border-orange-300/70 hover:border-orange-400 hover:shadow-orange-500/30 ring-2 ring-orange-200/40";
            default:
                return "bg-gradient-to-r from-slate-50 via-white to-blue-50 border-gray-200/50 hover:border-blue-300/50 hover:shadow-blue-500/10";
        }
    };

    const getCardSize = (index) => {
        if (index === 0) return "p-8 scale-105"; // Largest for #1
        if (index === 1 || index === 2) return "p-7 scale-102"; // Slightly larger for #2 and #3
        return "p-6"; // Default size for others
    };

    const getTextSizes = (index) => {
        if (index === 0) return { name: "text-2xl", points: "text-xl", badge: "text-base" };
        if (index === 1 || index === 2) return { name: "text-xl", points: "text-lg", badge: "text-sm" };
        return { name: "text-xl", points: "text-lg", badge: "text-sm" };
    };

    const getAvatarSize = (index) => {
        if (index === 0) return "w-16 h-16";
        if (index === 1 || index === 2) return "w-15 h-15";
        return "w-14 h-14";
    };

    const getSpecialEffects = (index) => {
        if (index === 0) return "hover:shadow-3xl hover:shadow-yellow-500/40 hover:-translate-y-2";
        if (index === 1) return "hover:shadow-3xl hover:shadow-gray-500/40 hover:-translate-y-2";
        if (index === 2) return "hover:shadow-3xl hover:shadow-orange-500/40 hover:-translate-y-2";
        return "hover:shadow-2xl hover:-translate-y-1";
    };

    const textSizes = getTextSizes(index);

    return (
        <div className={`group relative ${getCardGradient(index)} ${getCardSize(index)} rounded-2xl border-2 shadow-xl ${getSpecialEffects()} transition-all duration-500 transform hover:scale-[1.03] backdrop-blur-sm overflow-hidden ${isTopThree ? 'z-10' : 'z-0'}`}>
            {/* Enhanced glow effect for top 3 */}
            {isTopThree && (
                <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-white/40 pointer-events-none"></div>
            )}
            
            {/* Crown glow effect for #1 */}
            {index === 0 && (
                <div className="absolute -top-2 -left-2 -right-2 -bottom-2 bg-gradient-to-br from-yellow-300/20 via-transparent to-yellow-200/20 rounded-3xl blur-xl animate-pulse pointer-events-none"></div>
            )}

            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-white/20 pointer-events-none"></div>
            
            <div className="relative z-10 flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-4">
                        <Badge className={`${getRankBadgeColor(index)} px-4 py-2 rounded-2xl font-black ${textSizes.badge} tracking-wide ${isTopThree ? 'animate-pulse' : ''}`}>
                            #{index + 1}
                        </Badge>
                        <div className={`p-2 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg ${isTopThree ? 'ring-2 ring-white/50' : ''}`}>
                            {getRankIcon(index)}
                        </div>
                    </div>
                    <Avatar className={`${getAvatarSize(index)} bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl ${isTopThree ? 'ring-4 ring-blue-200/50 shadow-blue-500/30' : 'ring-4 ring-white/50'}`}>
                        <AvatarFallback className={`text-white bg-gradient-to-br from-blue-400 to-blue-500 font-black ${index === 0 ? 'text-xl' : 'text-lg'}`}>
                            {user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                        <h3 className={`font-black text-gray-800 ${textSizes.name} tracking-tight ${isTopThree ? 'drop-shadow-sm' : ''}`}>
                            {user.name}
                        </h3>
                        <div className="flex items-center gap-3">
                            <span className={`font-black !text-blue-700 ${textSizes.points} ${isTopThree ? 'drop-shadow-sm' : ''}`}>
                                {user.totalPoints}
                            </span>
                            <span className={`text-gray-600 font-semibold ${index === 0 ? 'text-base' : 'text-sm'}`}>
                                points
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <Button
                        variant="outline"
                        size="sm"
                        className={`relative border-2 border-gray-300 text-gray-700 rounded-xl ${isTopThree ? 'px-7 py-4' : 'px-6 py-3'} font-bold transition-all duration-500 transform hover:scale-105 hover:text-white shadow-lg hover:shadow-xl hover:shadow-gray-500/25 backdrop-blur-sm bg-gradient-to-r from-white/90 to-gray-50/80 hover:from-gray-700 hover:to-gray-800 disabled:opacity-60 disabled:hover:scale-100 disabled:hover:text-gray-700 overflow-hidden ${isTopThree ? 'ring-2 ring-gray-200/30' : ''}`}
                        onClick={() => setActiveUser(user)}
                        disabled={activeUser && activeUser._id === user._id}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-500/0 via-gray-400/20 to-gray-500/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700 ease-out"></div>
                        <div className="relative z-10 flex items-center">
                            <div className="p-1 rounded-lg bg-gray-100/60 hover:bg-white/50 transition-colors duration-300 mr-2">
                                <User className={`${isTopThree ? 'w-5 h-5' : 'w-4 h-4'} drop-shadow-sm`} />
                            </div>
                            <span className="tracking-wide">Login</span>
                        </div>
                    </Button>

                    <Button
                        size="sm"
                        className={`!bg-gradient-to-r !from-green-600 !to-green-700 !hover:from-green-700 !hover:to-green-800 !text-white rounded-xl ${isTopThree ? 'px-6 py-4' : 'px-5 py-3'} transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-bold backdrop-blur-sm ${isTopThree ? 'ring-2 ring-green-200/30 hover:shadow-green-500/30' : ''}`}
                        onClick={() => claimPoints(user._id)}
                        disabled={
                            !activeUser ||               // no one logged in
                            activeUser._id === user._id || // cannot claim from yourself
                            user.totalPoints <= 0          // cannot claim if target has 0 points
                        }

                    >
                        <Plus className={`${isTopThree ? 'w-5 h-5' : 'w-4 h-4'} mr-2`} />
                        Claim Points
                    </Button>
                </div>
            </div>
        </div>
    );
};


export default UserCard;
