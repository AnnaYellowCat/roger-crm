<?php

namespace App\Http\Controllers;

use App\Enums\BuildingType;
use App\Models\Building;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MapController extends Controller
{
    public function index()
    {
        $buildings = Building::with(['seats' => fn ($q) => $q->orderBy('position_index')])->get();

        return Inertia::render('MapPage', ['buildings' => $buildings]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:gazebo,cottage,pool',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price_per_hour' => 'required|numeric|min:0',
            'price_per_night' => 'nullable|numeric|min:0',
            'capacity' => 'required|integer|min:1',
            'left_position' => 'required|integer|min:0',
            'top_position' => 'required|integer|min:0',
            'is_available' => 'boolean',
            'images' => 'nullable|array',
        ]);

        if ($validated['type'] === BuildingType::COTTAGE->value && empty($validated['price_per_night'])) {
            return redirect()->back()->with('error', 'Для коттеджа необходимо указать цену за ночь');
        }

        if ($validated['type'] !== BuildingType::COTTAGE->value) {
            $validated['price_per_night'] = 0;
        }

        Building::create($validated);

        return redirect()->back()->with('success', 'Постройка создана!');
    }

    public function update(Request $request, Building $building)
    {
        $validated = $request->validate([
            'type' => 'sometimes|in:gazebo,cottage,pool',
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'price_per_hour' => 'sometimes|numeric|min:0',
            'price_per_night' => 'nullable|numeric|min:0',
            'capacity' => 'sometimes|integer|min:1',
            'left_position' => 'sometimes|integer|min:0',
            'top_position' => 'sometimes|integer|min:0',
            'is_available' => 'sometimes|boolean',
            'images' => 'nullable|array',
        ]);

        $currentType = is_object($building->type) ? $building->type->value : $building->type;
        $type = $validated['type'] ?? $currentType;

        if ($type === 'cottage' && empty($validated['price_per_night'] ?? $building->price_per_night)) {
            return redirect()->back()->with('error', 'Для коттеджа необходимо указать цену за ночь');
        }

        if (isset($validated['type']) && $validated['type'] !== 'cottage') {
            $validated['price_per_night'] = 0;
        }

        if (isset($validated['capacity']) && (int) $validated['capacity'] !== (int) $building->capacity && $building->activeBookings()->exists()) {
            return redirect()->back()->with('error', 'Нельзя изменить вместимость при наличии активных броней');
        }

        $wasAvailable = $building->is_available;
        $willBeAvailable = $validated['is_available'] ?? $building->is_available;

        try {
            $building->update($validated);

            if ($wasAvailable !== $willBeAvailable) {
                $building->seats()->update(['is_available' => $willBeAvailable]);
            }

            $message = 'Постройка обновлена!';
            if ($wasAvailable === false && $willBeAvailable === true) {
                $message .= ' Постройка снова доступна для бронирования.';
            }

            return redirect()->back()->with('success', $message);
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Ошибка при обновлении постройки: '.$e->getMessage());
        }
    }

    public function destroy(Request $request, Building $building)
    {
        $request->validate(['deletion_reason' => 'nullable|string|max:255']);
        $deletionReason = $request->input('deletion_reason', 'Постройка удалена администратором');

        try {
            $building->update(['deletion_reason' => $deletionReason]);
            $building->delete();
            $building->seats()->update(['is_available' => false]);

            return redirect()->back()->with('success', 'Постройка удалена!');
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Произошла ошибка при удалении постройки: '.$e->getMessage());
        }
    }

    public function updatePosition(Request $request, Building $building)
    {
        $validated = $request->validate([
            'left_position' => 'required|integer|min:0',
            'top_position' => 'required|integer|min:0',
        ]);

        $building->update($validated);

        return redirect()->back();
    }
}
