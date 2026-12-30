export class Person {
  public readonly id: number;
  public name: string;
  protected email: string;

  constructor(id: number, name: string, email: string) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  public getRole(): string {
    return "Person";
  }

  public introduce(): string {
    return `[${this.getRole()} #${this.id}] ${this.name} (${this.email})`;
  }
}
