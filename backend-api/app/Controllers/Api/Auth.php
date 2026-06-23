<?php
namespace App\Controllers;

use App\Models\UserModel;
use CodeIgniter\Controller;
use Firebase\JWT\JWT;

class AuthController extends Controller
{
    public function login()
    {
        // Ambil data dari request
        $data = $this->request->getJSON(true);
        
        // Log untuk debugging
        log_message('debug', 'Login attempt: ' . json_encode($data));
        
        $model = new UserModel();
        $user = $model->where('username', $data['username'])->first();

        // Log hasil query user
        log_message('debug', 'User from DB: ' . json_encode($user));

        if (!$user) {
            log_message('debug', 'User not found: ' . $data['username']);
            return $this->response->setJSON([
                'success' => false,
                'message' => 'Username tidak ditemukan'
            ])->setStatusCode(401);
        }

        // Cek password
        $passwordCheck = password_verify($data['password'], $user['password']);
        log_message('debug', 'Password check result: ' . ($passwordCheck ? 'true' : 'false'));

        if (!$passwordCheck) {
            log_message('debug', 'Password salah untuk user: ' . $data['username']);
            return $this->response->setJSON([
                'success' => false,
                'message' => 'Password salah'
            ])->setStatusCode(401);
        }

        // Generate JWT Token
        $key = 'rahasia_super_aman_12345';
        $payload = [
            'id' => $user['id'],
            'username' => $user['username'],
            'iat' => time(),
            'exp' => time() + 3600
        ];

        $token = JWT::encode($payload, $key, 'HS256');

        unset($user['password']);

        return $this->response->setJSON([
            'success' => true,
            'token' => $token,
            'user' => $user
        ]);
    }
}