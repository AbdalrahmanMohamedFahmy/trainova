"use client";

import { useState, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { usePermissions } from "@/app/utils/authAPI/authHooks";
import {
  Users,
  UserPlus,
  Ban,
  CheckCircle,
  Loader2,
  X,
  User,
  Eye,
  Database,
  Shirt,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// Badge not available — using styled spans
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import useGetProfiles from "@/app/utils/hooks/profilehooks/useGetProfiles";
import useCreatePlayerProfile from "@/app/utils/hooks/profilehooks/useCreatePlayerProfile";
import useCreateTeamStaffProfile from "@/app/utils/hooks/profilehooks/useCreateTeamStaffProfile";
import { TEAM_STAFF_ROLES } from "@/app/types/authTypes";
import { createPlayerProfile } from "@/app/utils/profileAPI/profile";
import type {
  Profile,
  CreatePlayerProfileRequest,
  CreateTeamStaffProfileRequest,
  TeamStaffRole,
} from "@/app/types/authTypes";
import toast from "react-hot-toast";

const POSITION_OPTIONS = [
  { value: 1, label: "GK" },
  { value: 2, label: "CB" },
  { value: 4, label: "LB" },
  { value: 8, label: "RB" },
  { value: 16, label: "CDM" },
  { value: 32, label: "CM" },
  { value: 64, label: "CAM" },
  { value: 128, label: "RW" },
  { value: 256, label: "LW" },
  { value: 512, label: "ST" },
];

const POSITION_MAP: Record<number, string> = Object.fromEntries(
  POSITION_OPTIONS.map((p) => [p.value, p.label])
);

const SEED_PLAYERS: CreatePlayerProfileRequest[] = [
  { showName: "Messi", fullName: "Lionel Andres Messi", photoPath: "", password: "Player@123", email: "messi@barcelona.local", playerNumber: 10, tShirtName: "MESSI", medicalStatus: "Fit", currentMainPosition: 128, otherAvailablePositions: 256, performanceLevel: 99, dateOfEnrolment: "2015-07-01" },
  { showName: "Suarez", fullName: "Luis Suarez", photoPath: "", password: "Player@123", email: "suarez@barcelona.local", playerNumber: 9, tShirtName: "SUAREZ", medicalStatus: "Fit", currentMainPosition: 512, otherAvailablePositions: 128, performanceLevel: 96, dateOfEnrolment: "2015-07-01" },
  { showName: "Neymar", fullName: "Neymar da Silva Santos Junior", photoPath: "", password: "Player@123", email: "neymar@barcelona.local", playerNumber: 11, tShirtName: "NEYMAR", medicalStatus: "Fit", currentMainPosition: 256, otherAvailablePositions: 128, performanceLevel: 95, dateOfEnrolment: "2015-07-01" },
  { showName: "Iniesta", fullName: "Andres Iniesta", photoPath: "", password: "Player@123", email: "iniesta@barcelona.local", playerNumber: 8, tShirtName: "INIESTA", medicalStatus: "Fit", currentMainPosition: 32, otherAvailablePositions: 64, performanceLevel: 94, dateOfEnrolment: "2015-07-01" },
  { showName: "Busquets", fullName: "Sergio Busquets", photoPath: "", password: "Player@123", email: "busquets@barcelona.local", playerNumber: 5, tShirtName: "BUSQUETS", medicalStatus: "Fit", currentMainPosition: 16, otherAvailablePositions: 32, performanceLevel: 92, dateOfEnrolment: "2015-07-01" },
  { showName: "Rakitic", fullName: "Ivan Rakitic", photoPath: "", password: "Player@123", email: "rakitic@barcelona.local", playerNumber: 4, tShirtName: "RAKITIC", medicalStatus: "Fit", currentMainPosition: 32, otherAvailablePositions: 64, performanceLevel: 90, dateOfEnrolment: "2015-07-01" },
  { showName: "Pique", fullName: "Gerard Pique", photoPath: "", password: "Player@123", email: "pique@barcelona.local", playerNumber: 3, tShirtName: "PIQUE", medicalStatus: "Fit", currentMainPosition: 2, otherAvailablePositions: 0, performanceLevel: 91, dateOfEnrolment: "2015-07-01" },
  { showName: "Mascherano", fullName: "Javier Mascherano", photoPath: "", password: "Player@123", email: "mascherano@barcelona.local", playerNumber: 14, tShirtName: "MASCHERANO", medicalStatus: "Fit", currentMainPosition: 2, otherAvailablePositions: 16, performanceLevel: 89, dateOfEnrolment: "2015-07-01" },
  { showName: "Alba", fullName: "Jordi Alba", photoPath: "", password: "Player@123", email: "alba@barcelona.local", playerNumber: 18, tShirtName: "ALBA", medicalStatus: "Fit", currentMainPosition: 4, otherAvailablePositions: 256, performanceLevel: 88, dateOfEnrolment: "2015-07-01" },
  { showName: "Alves", fullName: "Dani Alves", photoPath: "", password: "Player@123", email: "alves@barcelona.local", playerNumber: 22, tShirtName: "ALVES", medicalStatus: "Fit", currentMainPosition: 8, otherAvailablePositions: 128, performanceLevel: 88, dateOfEnrolment: "2015-07-01" },
  { showName: "Bravo", fullName: "Claudio Bravo", photoPath: "", password: "Player@123", email: "bravo@barcelona.local", playerNumber: 13, tShirtName: "BRAVO", medicalStatus: "Fit", currentMainPosition: 1, otherAvailablePositions: 0, performanceLevel: 87, dateOfEnrolment: "2015-07-01" },
  { showName: "TerStegen", fullName: "Marc Andre ter Stegen", photoPath: "", password: "Player@123", email: "terstegen@barcelona.local", playerNumber: 1, tShirtName: "TER STEGEN", medicalStatus: "Fit", currentMainPosition: 1, otherAvailablePositions: 0, performanceLevel: 89, dateOfEnrolment: "2015-07-01" },
  { showName: "Roberto", fullName: "Sergi Roberto", photoPath: "", password: "Player@123", email: "roberto@barcelona.local", playerNumber: 20, tShirtName: "SERGI ROBERTO", medicalStatus: "Fit", currentMainPosition: 8, otherAvailablePositions: 32, performanceLevel: 84, dateOfEnrolment: "2015-07-01" },
  { showName: "Mathieu", fullName: "Jeremy Mathieu", photoPath: "", password: "Player@123", email: "mathieu@barcelona.local", playerNumber: 24, tShirtName: "MATHIEU", medicalStatus: "Fit", currentMainPosition: 2, otherAvailablePositions: 4, performanceLevel: 80, dateOfEnrolment: "2015-07-01" },
  { showName: "Vermaelen", fullName: "Thomas Vermaelen", photoPath: "", password: "Player@123", email: "vermaelen@barcelona.local", playerNumber: 23, tShirtName: "VERMAELEN", medicalStatus: "Fit", currentMainPosition: 2, otherAvailablePositions: 0, performanceLevel: 79, dateOfEnrolment: "2015-07-01" },
  { showName: "Adriano", fullName: "Adriano Correia", photoPath: "", password: "Player@123", email: "adriano@barcelona.local", playerNumber: 21, tShirtName: "ADRIANO", medicalStatus: "Fit", currentMainPosition: 4, otherAvailablePositions: 8, performanceLevel: 81, dateOfEnrolment: "2015-07-01" },
  { showName: "Rafinha", fullName: "Rafinha Alcantara", photoPath: "", password: "Player@123", email: "rafinha@barcelona.local", playerNumber: 12, tShirtName: "RAFINHA", medicalStatus: "Fit", currentMainPosition: 32, otherAvailablePositions: 64, performanceLevel: 82, dateOfEnrolment: "2015-07-01" },
  { showName: "Arda", fullName: "Arda Turan", photoPath: "", password: "Player@123", email: "arda@barcelona.local", playerNumber: 7, tShirtName: "ARDA", medicalStatus: "Fit", currentMainPosition: 256, otherAvailablePositions: 64, performanceLevel: 84, dateOfEnrolment: "2016-01-01" },
  { showName: "Munir", fullName: "Munir El Haddadi", photoPath: "", password: "Player@123", email: "munir@barcelona.local", playerNumber: 17, tShirtName: "MUNIR", medicalStatus: "Fit", currentMainPosition: 512, otherAvailablePositions: 128, performanceLevel: 76, dateOfEnrolment: "2015-07-01" },
  { showName: "Sandro", fullName: "Sandro Ramirez", photoPath: "", password: "Player@123", email: "sandro@barcelona.local", playerNumber: 19, tShirtName: "SANDRO", medicalStatus: "Fit", currentMainPosition: 512, otherAvailablePositions: 256, performanceLevel: 75, dateOfEnrolment: "2015-07-01" },
];

type CreateMode = "player" | "staff" | null;
type ViewProfile = Profile | null;

const isPlayer = (p: Profile) => p.tShirtName && p.tShirtName.trim().length > 0;

const performanceBadge = (level: number) => {
  if (level >= 90) return "text-success border-success/30 bg-success/10";
  if (level >= 80) return "text-info border-info/30 bg-info/10";
  if (level >= 70) return "text-warning border-warning/30 bg-warning/10";
  return "text-danger border-danger/30 bg-danger/10";
};

const medicalBadge = (status: string) => {
  if (status === "Fit") return "text-success border-success/30 bg-success/10";
  return "text-danger border-danger/30 bg-danger/10";
};

export default function UsersManagementPage() {
  const { canManageUsers } = usePermissions();

  const [search, setSearch] = useState("");
  const { data: profiles, isLoading } = useGetProfiles(
    search ? { SearchTerm: search } : undefined
  );

  const [createMode, setCreateMode] = useState<CreateMode>(null);
  const [viewProfile, setViewProfile] = useState<ViewProfile>(null);

  const [playerForm, setPlayerForm] = useState<CreatePlayerProfileRequest>({
    showName: "", fullName: "", email: "", password: "",
    playerNumber: 0, tShirtName: "", medicalStatus: "Fit",
    currentMainPosition: 1, otherAvailablePositions: 0,
    performanceLevel: 0, dateOfEnrolment: new Date().toISOString().split("T")[0],
  });
  const queryClient = useQueryClient();
  const createPlayer = useCreatePlayerProfile();

  const [staffForm, setStaffForm] = useState<CreateTeamStaffProfileRequest>({
    showName: "", fullName: "", email: "", password: "", role: "FitnessCoach",
  });
  const createStaff = useCreateTeamStaffProfile();

  const allProfiles = profiles ?? [];

  const handleCreatePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    createPlayer.mutate(playerForm, {
      onSuccess: () => {
        setCreateMode(null);
        setPlayerForm({
          showName: "", fullName: "", email: "", password: "",
          playerNumber: 0, tShirtName: "", medicalStatus: "Fit",
          currentMainPosition: 1, otherAvailablePositions: 0,
          performanceLevel: 0, dateOfEnrolment: new Date().toISOString().split("T")[0],
        });
      },
    });
  };

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    createStaff.mutate(staffForm, {
      onSuccess: () => {
        setCreateMode(null);
        setStaffForm({ showName: "", fullName: "", email: "", password: "", role: "FitnessCoach" });
      },
    });
  };

  // Bulk seed
  const [seedProgress, setSeedProgress] = useState<{
    current: number; total: number; status: "idle" | "seeding" | "done" | "error"; errors: string[];
  }>({ current: 0, total: SEED_PLAYERS.length, status: "idle", errors: [] });

  const handleBulkSeed = useCallback(async () => {
    setSeedProgress({ current: 0, total: SEED_PLAYERS.length, status: "seeding", errors: [] });
    const errors: string[] = [];
    for (let i = 0; i < SEED_PLAYERS.length; i++) {
      try {
        await createPlayerProfile(SEED_PLAYERS[i]);
        setSeedProgress((prev) => ({ ...prev, current: i + 1 }));
      } catch {
        errors.push(SEED_PLAYERS[i].showName);
        setSeedProgress((prev) => ({ ...prev, current: i + 1 }));
      }
    }
    queryClient.invalidateQueries({ queryKey: ["profiles"] });
    if (errors.length === 0) {
      setSeedProgress((prev) => ({ ...prev, status: "done" }));
      toast.success(`Created ${SEED_PLAYERS.length} players successfully`);
    } else {
      setSeedProgress((prev) => ({ ...prev, status: "error", errors }));
      toast.error(`Created ${SEED_PLAYERS.length - errors.length}/${SEED_PLAYERS.length} players`);
    }
  }, []);

  const isCreating = createPlayer.isPending || createStaff.isPending;

  if (!canManageUsers) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Ban className="h-16 w-16 text-red-400" />
        <h2 className="text-xl font-semibold">Access restricted</h2>
        <p className="text-muted-foreground">
          Only System Administrators and Assistant Coaches can manage users.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Users className="h-6 w-6" />
            Club Users
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage players, coaches, medical staff, analysts, and support personnel
          </p>
        </div>
        {!createMode && !viewProfile && (
          <div className="flex flex-wrap gap-2">
            <Button variant="default" size="sm" onClick={() => setCreateMode("player")}>
              <UserPlus className="h-4 w-4 mr-1" /> Add Player
            </Button>
            <Button variant="outline" size="sm" onClick={() => setCreateMode("staff")}>
              <UserPlus className="h-4 w-4 mr-1" /> Add Staff
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleBulkSeed}
              disabled={seedProgress.status === "seeding"}
              className="text-amber-500 border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-500"
            >
              <Database className="h-4 w-4 mr-1" />
              {seedProgress.status === "seeding" ? `Creating ${seedProgress.current}/${seedProgress.total}...` : "Seed Squad"}
            </Button>
          </div>
        )}
      </header>

      {/* Create Player Form */}
      {createMode === "player" && (
        <Card className="border-emerald-500/30">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">New Player</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setCreateMode(null)}>
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreatePlayer} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full name *</label>
                  <Input
                    required
                    value={playerForm.fullName}
                    onChange={(e) => setPlayerForm({ ...playerForm, fullName: e.target.value, showName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email *</label>
                  <Input type="email" required value={playerForm.email}
                    onChange={(e) => setPlayerForm({ ...playerForm, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password *</label>
                  <Input type="password" required minLength={6} value={playerForm.password}
                    onChange={(e) => setPlayerForm({ ...playerForm, password: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Player number</label>
                  <Input type="number" min={0} max={99} value={playerForm.playerNumber || ""}
                    onChange={(e) => setPlayerForm({ ...playerForm, playerNumber: parseInt(e.target.value) || 0 })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">T-Shirt name</label>
                  <Input value={playerForm.tShirtName}
                    onChange={(e) => setPlayerForm({ ...playerForm, tShirtName: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Position *</label>
                  <Select
                    value={playerForm.currentMainPosition.toString()}
                    onValueChange={(v) => setPlayerForm({ ...playerForm, currentMainPosition: parseInt(v) })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select position" />
                    </SelectTrigger>
                    <SelectContent>
                      {POSITION_OPTIONS.map((p) => (
                        <SelectItem key={p.value} value={p.value.toString()}>{p.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Medical status</label>
                  <Select
                    value={playerForm.medicalStatus}
                    onValueChange={(v) => setPlayerForm({ ...playerForm, medicalStatus: v as "Fit" | "Injured" })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fit">Fit</SelectItem>
                      <SelectItem value="Injured">Injured</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Enrolment date</label>
                  <Input type="date" value={playerForm.dateOfEnrolment || ""}
                    onChange={(e) => setPlayerForm({ ...playerForm, dateOfEnrolment: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <Button type="button" variant="outline" onClick={() => setCreateMode(null)}>Cancel</Button>
                <Button type="submit" disabled={isCreating}>
                  {isCreating ? "Creating..." : "Create Player"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Create Staff Form */}
      {createMode === "staff" && (
        <Card className="border-emerald-500/30">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">New Staff Member</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setCreateMode(null)}>
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateStaff} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full name *</label>
                  <Input required value={staffForm.fullName}
                    onChange={(e) => setStaffForm({ ...staffForm, fullName: e.target.value, showName: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email *</label>
                  <Input type="email" required value={staffForm.email}
                    onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password *</label>
                  <Input type="password" required minLength={6} value={staffForm.password}
                    onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Role *</label>
                  <Select value={staffForm.role} onValueChange={(v) => setStaffForm({ ...staffForm, role: v as TeamStaffRole })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TEAM_STAFF_ROLES.map((r) => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Insurance link</label>
                  <Input value={staffForm.insuranceFilesLink || ""}
                    onChange={(e) => setStaffForm({ ...staffForm, insuranceFilesLink: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contract link</label>
                  <Input value={staffForm.contractFilesLink || ""}
                    onChange={(e) => setStaffForm({ ...staffForm, contractFilesLink: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <Button type="button" variant="outline" onClick={() => setCreateMode(null)}>Cancel</Button>
                <Button type="submit" disabled={isCreating}>
                  {isCreating ? "Creating..." : "Create Staff"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Seed Progress */}
      {seedProgress.status === "seeding" && (
        <Card className="border-amber-500/30">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
              <div>
                <p className="font-semibold">Seeding squad...</p>
                <p className="text-sm text-muted-foreground">
                  Created {seedProgress.current} of {seedProgress.total} players
                </p>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-activebg">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-300"
                style={{ width: `${(seedProgress.current / seedProgress.total) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {seedProgress.status === "done" && (
        <Card className="border-emerald-500/30">
          <CardContent className="p-6 flex items-center gap-3">
            <CheckCircle className="h-6 w-6 text-emerald-500" />
            <div>
              <p className="font-semibold text-emerald-500">All players created</p>
              <p className="text-sm text-muted-foreground">{seedProgress.total} squad members added</p>
            </div>
          </CardContent>
        </Card>
      )}

      {seedProgress.status === "error" && seedProgress.errors.length > 0 && (
        <Card className="border-red-500/30">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Ban className="h-5 w-5 text-red-500" />
              <p className="font-semibold text-red-500">
                Created {seedProgress.total - seedProgress.errors.length}/{seedProgress.total} players
              </p>
            </div>
            <p className="text-sm text-muted-foreground">Failed: {seedProgress.errors.join(", ")}</p>
          </CardContent>
        </Card>
      )}

      {/* View Profile Detail */}
      {viewProfile && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              {isPlayer(viewProfile) ? <Shirt className="h-5 w-5" /> : <User className="h-5 w-5" />}
              {viewProfile.fullName}
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setViewProfile(null)}>
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium">{viewProfile.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Show Name</p>
                <p className="font-medium">{viewProfile.showName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Status</p>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${viewProfile.isActive ? "bg-emerald-500/15 text-emerald-500" : "bg-gray-500/15 text-gray-500"}`}>
                  {viewProfile.isActive ? "Active" : "Inactive"}
                </span>
              </div>
              {isPlayer(viewProfile) && (
                <>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Player Number</p>
                    <p className="font-medium">#{viewProfile.playerNumber}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">T-Shirt Name</p>
                    <p className="font-medium">{viewProfile.tShirtName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Position</p>
                    <p className="font-medium">{POSITION_MAP[viewProfile.currentMainPosition] ?? "Unknown"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Performance Level</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${performanceBadge(viewProfile.performanceLevel)}`}>
                      {viewProfile.performanceLevel}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Medical Status</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${medicalBadge(viewProfile.medicalStatus)}`}>
                      {viewProfile.medicalStatus}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Enrolment Date</p>
                    <p className="font-medium">{viewProfile.dateOfEnrolment}</p>
                  </div>
                </>
              )}
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Created At</p>
                <p className="font-medium">{new Date(viewProfile.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search */}
      {!viewProfile && (
        <div className="relative max-w-sm">
          <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedtx" />
          <Input
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      )}

      {/* Summary Cards */}
      {!isLoading && !viewProfile && allProfiles.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "All Users", count: allProfiles.length, icon: Users },
            { label: "Active", count: allProfiles.filter((p) => p.isActive).length, icon: CheckCircle },
            { label: "Players", count: allProfiles.filter(isPlayer).length, icon: Shirt },
            { label: "Staff", count: allProfiles.filter((p) => !isPlayer(p)).length, icon: User },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-4 text-center space-y-1">
                  <Icon className="h-5 w-5 mx-auto text-muted-foreground" />
                  <p className="text-2xl font-bold">{stat.count}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Users table */}
      {!isLoading && !viewProfile && (
        <Card>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead className="text-center">#</TableHead>
                  <TableHead className="text-center">Perf</TableHead>
                  <TableHead>Medical</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allProfiles.map((profile: Profile) => (
                  <TableRow key={profile.id}>
                    <TableCell className="font-medium">{profile.fullName}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{profile.email}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/20 text-secondary-foreground w-fit">
                        {isPlayer(profile) ? <Shirt className="h-3 w-3" /> : <User className="h-3 w-3" />}
                        {isPlayer(profile) ? "Player" : "Staff"}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs">
                      {isPlayer(profile)
                        ? (POSITION_MAP[profile.currentMainPosition] ?? "—")
                        : "—"}
                    </TableCell>
                    <TableCell className="text-center text-xs">
                      {isPlayer(profile) ? `#${profile.playerNumber}` : "—"}
                    </TableCell>
                    <TableCell className="text-center">
                      {isPlayer(profile) ? (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${performanceBadge(profile.performanceLevel)}`}>
                          {profile.performanceLevel}
                        </span>
                      ) : "—"}
                    </TableCell>
                    <TableCell>
                      {isPlayer(profile) ? (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${medicalBadge(profile.medicalStatus)}`}>
                          {profile.medicalStatus}
                        </span>
                      ) : "—"}
                    </TableCell>
                    <TableCell>
                      {profile.isActive ? (
                        <span className="flex items-center gap-1 text-emerald-600 text-xs">
                          <CheckCircle className="h-3 w-3" /> Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-amber-600 text-xs">
                          <Ban className="h-3 w-3" /> Inactive
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => setViewProfile(profile)}>
                        <Eye className="h-3.5 w-3.5 mr-1" /> View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {allProfiles.length === 0 && (
            <div className="p-8 text-center text-muted-foreground flex flex-col items-center gap-2">
              <Users className="h-10 w-10 text-muted-foreground/40" />
              <p>No users found{search ? ` matching "${search}"` : ""}</p>
              <p className="text-xs">Use the &quot;Add Player&quot; or &quot;Add Staff&quot; button to create new users</p>
            </div>
          )}
        </Card>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      )}
    </div>
  );
}
