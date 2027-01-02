<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'code',
        'name',
        'email',
        'phone',
        'password',
        'status',
        'preset',
        'permissions',
        'last_login_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'last_login_at' => 'datetime',
            'password' => 'hashed',
            'permissions' => 'array',
        ];
    }

    public function hasPermission(string $module, string $ability = 'view'): bool
    {
        if ($this->status !== 'Active') {
            return false;
        }
        if ($this->preset === 'admin') {
            return true;
        }
        $perms = $this->permissions ?? [];
        $mod = $perms[$module] ?? null;
        if (!is_array($mod) || empty($mod['enabled'])) {
            return false;
        }
        if ($ability === 'enabled') {
            return true;
        }
        return !empty($mod[$ability]);
    }

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->code ?: ('U' . $this->id),
            'dbId' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone ?? '',
            'status' => $this->status ?? 'Active',
            'preset' => $this->preset ?? 'support',
            'permissions' => $this->permissions ?? [],
            'lastLogin' => $this->last_login_at ? $this->last_login_at->diffForHumans() : 'Never',
        ];
    }
}
