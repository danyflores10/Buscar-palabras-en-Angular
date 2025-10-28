import { Component, signal, effect, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Palabra {
  id: number;
  texto: string;
}

@Component({
  selector: 'app-lista-palabras',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-palabras.html',
  styleUrl: './lista-palabras.css'
})
export class ListaPalabrasComponent {
  palabras = signal<Palabra[]>(this.cargar());
  nueva = '';                     // ✅ variable normal para ngModel
  editId: number | null = null;
  editTexto = '';

  total = computed(() => this.palabras().length);
  private nextId = this.palabras().reduce((max, p) => Math.max(max, p.id), 0) + 1;

  constructor() {
    effect(() => {
      localStorage.setItem('palabras', JSON.stringify(this.palabras()));
    });
  }

  private cargar(): Palabra[] {
    try {
      const raw = localStorage.getItem('palabras');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private normaliza(t: string) {
    return t.trim().replace(/\s+/g, ' ');
  }

  private existe(texto: string, excluirId?: number) {
    const t = texto.toLowerCase();
    return this.palabras().some(p => p.texto.toLowerCase() === t && p.id !== excluirId);
  }

  agregar() {
    const limpio = this.normaliza(this.nueva);
    if (!limpio || this.existe(limpio)) return;
    this.palabras.update(arr => [...arr, { id: this.nextId++, texto: limpio }]);
    this.nueva = '';
  }

  eliminar(id: number) {
    if (!confirm('¿Eliminar esta palabra?')) return;
    this.palabras.update(arr => arr.filter(p => p.id !== id));
    if (this.editId === id) this.cancelar();
  }

  editar(p: Palabra) {
    this.editId = p.id;
    this.editTexto = p.texto;
  }

  guardar() {
    if (this.editId == null) return;
    const limpio = this.normaliza(this.editTexto);
    if (!limpio || this.existe(limpio, this.editId)) return;
    this.palabras.update(arr =>
      arr.map(p => (p.id === this.editId ? { ...p, texto: limpio } : p))
    );
    this.cancelar();
  }

  cancelar() {
    this.editId = null;
    this.editTexto = '';
  }

  trackById(_: number, p: Palabra) { return p.id; }
}
