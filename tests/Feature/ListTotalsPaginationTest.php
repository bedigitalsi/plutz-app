<?php

namespace Tests\Feature;

use App\Models\Expense;
use App\Models\Income;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;

class ListTotalsPaginationTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(string ...$perms): User
    {
        foreach ($perms as $p) {
            Permission::firstOrCreate(['name' => $p, 'guard_name' => 'web']);
        }
        $u = User::factory()->create();
        $u->givePermissionTo($perms);

        return $u;
    }

    /** @test */
    public function expense_totals_cover_all_rows_not_just_the_first_page()
    {
        $user = $this->userWith('expenses.view');
        for ($i = 1; $i <= 25; $i++) {
            Expense::create(['invoice_date' => now()->subDays($i)->toDateString(), 'amount' => 10, 'currency' => 'EUR',
                'company_name' => "Firma $i", 'status' => 'paid', 'created_by' => $user->id]);
        }

        $this->actingAs($user)->get(route('expenses.index'))->assertOk()->assertInertia(fn ($page) => $page
            ->component('Expenses/Index')
            ->has('expenses.data', 20)
            ->where('totals.count', 25)
            ->where('totals.sum', fn ($sum) => (float) $sum === 250.0)
            ->where('expenses.last_page', 2));

        // page buttons are translated for Slovenian users
        app()->setLocale('sl');
        $links = Expense::query()->paginate(20)->linkCollection();
        $this->assertStringContainsString('Prejšnja', $links->first()['label']);
        $this->assertStringContainsString('Naslednja', $links->last()['label']);

        // filters still apply to the totals
        $this->actingAs($user)->get(route('expenses.index', ['company' => 'Firma 1']))->assertInertia(fn ($page) => $page
            ->where('totals.count', 11)); // Firma 1, 10-19
    }

    /** @test */
    public function income_totals_cover_all_rows_not_just_the_first_page()
    {
        $user = $this->userWith('income.view');
        for ($i = 1; $i <= 25; $i++) {
            Income::create(['income_date' => now()->subDays($i)->toDateString(), 'amount' => 100, 'currency' => 'EUR',
                'created_by' => $user->id]);
        }

        $this->actingAs($user)->get(route('incomes.index'))->assertOk()->assertInertia(fn ($page) => $page
            ->component('Incomes/Index')
            ->has('incomes.data', 20)
            ->where('totals.count', 25)
            ->where('totals.sum', fn ($sum) => (float) $sum === 2500.0));
    }
}
